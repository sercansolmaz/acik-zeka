"""Shared loader for BILGEM-AI/Bilge-embedding-1B.

Security: the model needs `trust_remote_code=True`, which executes Python code
from the model repository. Before loading, we download only that file at the
pinned revision, hash it, and refuse to continue unless the hash is listed in
services/inference/remote_code_review.json (written after a human reviewed it).
"""
from __future__ import annotations

import hashlib
import json
import os
import platform
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MODEL_ID = "BILGEM-AI/Bilge-embedding-1B"
# Revision verified on 2026-12-12 via the Hugging Face API. Change only after re-review.
MODEL_REVISION = "fe3d333f21dca7dc28d62bffc9d9a8660f2efd16"
REMOTE_CODE_FILES = ["modeling_llama_bidirect.py"]
REVIEW_FILE = Path(__file__).with_name("remote_code_review.json")

STS_PROMPT = "Yönerge: Anlamsal olarak benzer metni getirin\nSorgu: "
QUERY_PROMPT = "Yönerge: Bir soru verildiğinde, soruyu yanıtlayan pasajları getirin\nSorgu: "


class RemoteCodeNotApproved(RuntimeError):
    pass


def _sha256(path: str | Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 16), b""):
            h.update(chunk)
    return h.hexdigest()


def load_review() -> dict:
    if REVIEW_FILE.exists():
        return json.loads(REVIEW_FILE.read_text(encoding="utf-8"))
    return {"model": MODEL_ID, "approved": []}


def check_remote_code(approve: bool = False, reviewer: str | None = None) -> dict[str, str]:
    """Download the remote-code files at the pinned revision and verify their hashes.

    With approve=True (after a human has read the files) the hashes are recorded.
    """
    from huggingface_hub import hf_hub_download

    review = load_review()
    approved = {(a["file"], a["revision"], a["sha256"]) for a in review["approved"]}
    hashes: dict[str, str] = {}
    for name in REMOTE_CODE_FILES:
        path = hf_hub_download(MODEL_ID, name, revision=MODEL_REVISION)
        digest = _sha256(path)
        hashes[name] = digest
        if (name, MODEL_REVISION, digest) in approved:
            continue
        if approve:
            if not reviewer:
                raise SystemExit("--approve-remote-code needs --reviewer NAME")
            review["approved"].append(
                {
                    "file": name,
                    "revision": MODEL_REVISION,
                    "sha256": digest,
                    "reviewer": reviewer,
                    "reviewedAt": datetime.now(timezone.utc).date().isoformat(),
                }
            )
        else:
            raise RemoteCodeNotApproved(
                f"{name} @ {MODEL_REVISION[:7]} (sha256 {digest[:16]}…) has not been reviewed.\n"
                f"Read it first: {path}\n"
                "Then run again with --approve-remote-code --reviewer 'Your Name'."
            )
    if approve:
        REVIEW_FILE.write_text(json.dumps(review, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return hashes


def pick_device(requested: str = "auto") -> str:
    import torch

    if requested != "auto":
        return requested
    if torch.cuda.is_available():
        return "cuda"
    if torch.backends.mps.is_available():
        return "mps"
    return "cpu"


@dataclass
class Loaded:
    model: object
    device: str
    dtype: str


def load_model(device: str = "auto", dtype: str = "bfloat16") -> Loaded:
    """Load the model the way the official model card does, at the pinned revision."""
    import torch
    from sentence_transformers import SentenceTransformer

    # Always verify, also offline: hf_hub_download then hashes the cached copy,
    # which is the same file transformers is about to execute.
    check_remote_code()
    dev = pick_device(device)
    torch_dtype = {"bfloat16": torch.bfloat16, "float32": torch.float32, "float16": torch.float16}[dtype]
    model = SentenceTransformer(
        MODEL_ID,
        revision=MODEL_REVISION,
        trust_remote_code=True,
        device=dev,
        model_kwargs={"dtype": torch_dtype},
    )
    return Loaded(model=model, device=dev, dtype=dtype)


def run_info(loaded: Loaded, script: str) -> dict:
    import numpy
    import sentence_transformers
    import torch
    import transformers

    device = loaded.device
    if device == "cpu":
        device = f"cpu ({platform.machine()}, {platform.system()})"
    elif device == "mps":
        device = f"mps (Apple Silicon, {platform.machine()}, macOS {platform.mac_ver()[0]})"
    elif device == "cuda":
        device = f"cuda ({torch.cuda.get_device_name(0)})"
    return {
        "model": MODEL_ID,
        "revision": MODEL_REVISION,
        "libraries": {
            "torch": torch.__version__,
            "transformers": transformers.__version__,
            "sentence-transformers": sentence_transformers.__version__,
            "numpy": numpy.__version__,
            "python": platform.python_version(),
        },
        "device": device,
        "dtype": loaded.dtype,
        "ranAt": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "script": script,
    }
