#!/usr/bin/env python3
"""Produce the Lab's precomputed results by running the real Bilge-embedding-1B model.

Nothing here invents a score. Each result file is written only after its own real
run succeeds; a step that cannot load its model stops and writes nothing, so that
page keeps showing "model test pending". (With `all`, the tokenizer file may
already be written when the embedding step stops.)

Usage (from the repository root, inside .venv):
  hf auth login                                   # after accepting the license on huggingface.co yourself
  python scripts/generate_embeddings.py check     # downloads and hashes the remote code; read it
  python scripts/generate_embeddings.py check --approve-remote-code --reviewer "Name"
  python scripts/generate_embeddings.py all [--device auto|cpu|mps|cuda] [--dtype bfloat16|float32]
"""
from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "services" / "inference"))

import bilge_embed as be  # noqa: E402

OUT = ROOT / "data" / "evaluations"
SCRIPT = "scripts/generate_embeddings.py"


def read_jsonl(path: Path) -> list[dict]:
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]


def write_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {path.relative_to(ROOT)}")


def cos_rows(a, b) -> list[list[float]]:
    """Cosine similarity; the model already L2-normalizes, we normalize again defensively."""
    import numpy as np

    a = np.asarray(a, dtype=np.float32)
    b = np.asarray(b, dtype=np.float32)
    a /= np.linalg.norm(a, axis=1, keepdims=True)
    b /= np.linalg.norm(b, axis=1, keepdims=True)
    return (a @ b.T).tolist()


def run_similarity(loaded: be.Loaded) -> None:
    records = read_jsonl(ROOT / "data" / "meaning" / "meaning.jsonl")
    m = loaded.model
    items = []
    t0 = time.time()
    for r in records:
        # Symmetric task: same `sts` prompt on both sides, as the model card instructs.
        anchor = m.encode([r["anchor"]], prompt_name="sts")
        opts = m.encode(r["options"], prompt_name="sts")
        scores = cos_rows(anchor, opts)[0]
        items.append({"recordId": r["id"], "scores": [round(s, 6) for s in scores]})
    print(f"similarity: {len(items)} records in {time.time() - t0:.1f}s")
    write_json(
        OUT / "similarity.bilge-embedding-1b.json",
        {
            "kind": "similarity",
            "run": be.run_info(loaded, SCRIPT + " similarity"),
            "promptName": "sts",
            "prompt": be.STS_PROMPT,
            "items": items,
        },
    )


def run_search(loaded: be.Loaded) -> None:
    corpus = read_jsonl(ROOT / "data" / "search" / "corpus.jsonl")
    queries = json.loads((ROOT / "data" / "search" / "queries.json").read_text(encoding="utf-8"))
    m = loaded.model
    t0 = time.time()
    doc_emb = m.encode_document([f"{d['title']}\n{d['text']}" for d in corpus])
    q_emb = m.encode_query([q["text"] for q in queries])
    sims = cos_rows(q_emb, doc_emb)
    out_queries = []
    for q, row in zip(queries, sims):
        ranked = sorted(zip(corpus, row), key=lambda x: x[1], reverse=True)[:10]
        out_queries.append(
            {"id": q["id"], "text": q["text"], "results": [{"docId": d["id"], "score": round(s, 6)} for d, s in ranked]}
        )
    print(f"search: {len(queries)} queries × {len(corpus)} docs in {time.time() - t0:.1f}s")
    write_json(
        OUT / "search.bilge-embedding-1b.json",
        {
            "kind": "search",
            "run": be.run_info(loaded, SCRIPT + " search"),
            "queryPrompt": be.QUERY_PROMPT,
            "documentPrompt": "",
            "queries": out_queries,
        },
    )


# Ungated, openly licensed tokenizers used for comparison (license checked 2026-12-12).
COMPARE_TOKENIZERS = [
    {"id": "bert-turkish", "repo": "dbmdz/bert-base-turkish-cased", "label": "BERTurk (dbmdz, MIT)"},
    {"id": "qwen2.5", "repo": "Qwen/Qwen2.5-0.5B", "label": "Qwen2.5 (Apache-2.0)"},
]


def run_tokenizer() -> None:
    from huggingface_hub import model_info
    from transformers import AutoTokenizer

    inputs = json.loads((ROOT / "data" / "lab" / "tokenizer-inputs.json").read_text(encoding="utf-8"))
    tokenizers = [{"id": "bilge", "repo": be.MODEL_ID, "label": "BİLGE (Bilge-embedding-1B)", "revision": be.MODEL_REVISION}]
    for t in COMPARE_TOKENIZERS:
        tokenizers.append({**t, "revision": model_info(t["repo"]).sha})
    loaded = {
        t["id"]: AutoTokenizer.from_pretrained(t["repo"], revision=t["revision"]) for t in tokenizers
    }
    items = []
    for text in inputs:
        by = {}
        for t in tokenizers:
            tok = loaded[t["id"]]
            ids = tok(text, add_special_tokens=False)["input_ids"]
            pieces = [tok.decode([i]) for i in ids]
            by[t["id"]] = {"tokens": pieces, "count": len(ids)}
        items.append({"text": text, "characters": len(text), "words": len(text.split()), "byTokenizer": by})
    import transformers

    write_json(
        OUT / "tokenizer.json",
        {
            "kind": "tokenizer",
            "tokenizers": [
                {"id": t["id"], "label": t["label"], "revision": t["revision"], "library": f"transformers {transformers.__version__}"}
                for t in tokenizers
            ],
            "ranAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "script": SCRIPT + " tokenizer",
            "items": items,
        },
    )


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("task", choices=["check", "similarity", "search", "tokenizer", "all"])
    p.add_argument("--device", default="auto")
    p.add_argument("--dtype", default="bfloat16", choices=["bfloat16", "float32", "float16"])
    p.add_argument("--approve-remote-code", action="store_true")
    p.add_argument("--reviewer")
    a = p.parse_args()

    try:
        if a.task == "check":
            hashes = be.check_remote_code(approve=a.approve_remote_code, reviewer=a.reviewer)
            print(json.dumps(hashes, indent=2))
            return
        if a.task in ("tokenizer", "all"):
            run_tokenizer()
        if a.task in ("similarity", "search", "all"):
            t0 = time.time()
            loaded = be.load_model(a.device, a.dtype)
            print(f"loaded {be.MODEL_ID}@{be.MODEL_REVISION[:7]} on {loaded.device} ({loaded.dtype}) in {time.time() - t0:.1f}s")
            if a.task in ("similarity", "all"):
                run_similarity(loaded)
            if a.task in ("search", "all"):
                run_search(loaded)
    except be.RemoteCodeNotApproved as e:
        sys.exit(f"STOP: {e}")
    except Exception as e:  # gated repo without token, network, OOM…
        name = type(e).__name__
        if "GatedRepo" in name or "401" in str(e) or "403" in str(e):
            sys.exit(
                "STOP: no access to the gated model. Accept the license on huggingface.co with your own account, "
                "then run `hf auth login` (or set HF_TOKEN). No result was written for this step."
            )
        raise


if __name__ == "__main__":
    main()
