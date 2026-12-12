#!/usr/bin/env python3
"""Validate every data file in data/ against data/schemas/*.schema.json plus rules
JSON Schema cannot express. Exit code 1 on any problem (used in CI).

Checks: schema, duplicate IDs, answer index range, review-status rules, license
metadata, precomputed results reference existing records, and that no result file
is marked as mock/sample data.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
errors: list[str] = []


def schema(name: str) -> Draft202012Validator:
    return Draft202012Validator(json.loads((DATA / "schemas" / f"{name}.schema.json").read_text(encoding="utf-8")))


def check(validator: Draft202012Validator, obj, where: str) -> None:
    for e in validator.iter_errors(obj):
        loc = "/".join(str(p) for p in e.absolute_path)
        errors.append(f"{where}{'/' + loc if loc else ''}: {e.message}")


def load_jsonl(path: Path) -> list[dict]:
    rows = []
    for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        try:
            rows.append(json.loads(line))
        except json.JSONDecodeError as e:
            errors.append(f"{path.relative_to(ROOT)}:{i}: invalid JSON ({e})")
    return rows


def dupes(ids: list[str], where: str) -> None:
    seen: set[str] = set()
    for i in ids:
        if i in seen:
            errors.append(f"{where}: duplicate id {i}")
        seen.add(i)


def main() -> int:
    # Catalogs
    for name, rel, key in [
        ("model-catalog", "models/models.json", "slug"),
        ("dataset-catalog", "datasets/datasets.json", "slug"),
        ("project-catalog", "projects/projects.json", "slug"),
    ]:
        data = json.loads((DATA / rel).read_text(encoding="utf-8"))
        check(schema(name), data, rel)
        dupes([d.get(key) for d in data], rel)
    for m in json.loads((DATA / "models/models.json").read_text(encoding="utf-8")):
        if m.get("status") == "released" and (not m.get("license") or not m.get("hfId") or not m.get("revision")):
            errors.append(f"models.json/{m.get('slug')}: released models need license, hfId and revision")

    # Meaning dataset
    meaning = load_jsonl(DATA / "meaning/meaning.jsonl")
    v = schema("meaning-record")
    for r in meaning:
        rid = r.get("id", "?")
        check(v, r, f"meaning.jsonl/{rid}")
        opts = r.get("options", [])
        if not isinstance(r.get("answer"), int) or not (0 <= r["answer"] < len(opts)):
            errors.append(f"meaning.jsonl/{rid}: answer index out of range")
        if len(set(opts)) != len(opts):
            errors.append(f"meaning.jsonl/{rid}: duplicate options")
        if r.get("status") == "human-reviewed" and not r.get("reviewers"):
            errors.append(f"meaning.jsonl/{rid}: human-reviewed without reviewers")
        if r.get("status") == "human-reviewed" and r.get("contributor", {}).get("type") != "human" and len(r.get("reviewers", [])) < 1:
            errors.append(f"meaning.jsonl/{rid}: LLM-written records need a named human reviewer to be human-reviewed")
        if r.get("license") != "CC-BY-4.0":
            errors.append(f"meaning.jsonl/{rid}: license must be CC-BY-4.0")
    dupes([r.get("id") for r in meaning], "meaning.jsonl")
    meaning_ids = {r.get("id") for r in meaning}

    # Search corpus and queries
    corpus = load_jsonl(DATA / "search/corpus.jsonl")
    v = schema("corpus-document")
    for d in corpus:
        check(v, d, f"corpus.jsonl/{d.get('id')}")
    dupes([d.get("id") for d in corpus], "corpus.jsonl")
    doc_ids = {d.get("id") for d in corpus}
    queries = json.loads((DATA / "search/queries.json").read_text(encoding="utf-8"))
    dupes([q["id"] for q in queries], "queries.json")
    for q in queries:
        for rel in q.get("relevant", []):
            if rel not in doc_ids:
                errors.append(f"queries.json/{q['id']}: unknown doc {rel}")

    # Precomputed results (optional until the model has been run)
    ev = DATA / "evaluations"
    for name, fname in [
        ("similarity-results", "similarity.bilge-embedding-1b.json"),
        ("search-results", "search.bilge-embedding-1b.json"),
        ("tokenizer-results", "tokenizer.json"),
    ]:
        f = ev / fname
        if not f.exists():
            continue
        text = f.read_text(encoding="utf-8")
        if '"mock"' in text.lower() or '"sample": true' in text.lower():
            errors.append(f"evaluations/{fname}: mock/sample data must not be committed")
        data = json.loads(text)
        check(schema(name), data, f"evaluations/{fname}")
        if name == "similarity-results":
            by_id = {r["id"]: r for r in meaning}
            for it in data.get("items", []):
                rec = by_id.get(it["recordId"])
                if rec is None:
                    errors.append(f"evaluations/{fname}: unknown record {it['recordId']}")
                elif len(it["scores"]) != len(rec["options"]):
                    errors.append(f"evaluations/{fname}: {it['recordId']} scores/options length mismatch (stale results?)")
        if name == "search-results":
            for q in data.get("queries", []):
                for res in q["results"]:
                    if res["docId"] not in doc_ids:
                        errors.append(f"evaluations/{fname}: unknown doc {res['docId']}")

    _ = meaning_ids
    if errors:
        print(f"{len(errors)} problem(s):")
        for e in errors[:200]:
            print(" -", e)
        return 1
    print(f"OK · {len(meaning)} meaning records · {len(corpus)} docs · {len(queries)} queries")
    return 0


if __name__ == "__main__":
    sys.exit(main())
