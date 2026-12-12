"""İki metnin anlamsal benzerliği (Bilge-embedding-1B, iki tarafta sts prompt'u)."""
from __future__ import annotations

import argparse

from lib import cosine, format_result

MODEL_ID = "BILGEM-AI/Bilge-embedding-1B"
# 2026-12-12'de Hugging Face API ile doğrulanan sürüm; yalnızca yeniden inceleme sonrası değiştirin.
MODEL_REVISION = "fe3d333f21dca7dc28d62bffc9d9a8660f2efd16"


def pick_device() -> str:
    import torch

    if torch.cuda.is_available():
        return "cuda"
    if torch.backends.mps.is_available():
        return "mps"
    return "cpu"


def load_model(dtype: str):
    """Modeli sabit revision ile yükler. trust_remote_code=True: README'deki uyarıyı okuyun."""
    import torch
    from sentence_transformers import SentenceTransformer

    torch_dtype = torch.float32 if dtype == "float32" else torch.bfloat16
    return SentenceTransformer(
        MODEL_ID,
        revision=MODEL_REVISION,
        trust_remote_code=True,
        model_kwargs={"dtype": torch_dtype},
        device=pick_device(),
    )


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("text_a")
    p.add_argument("text_b")
    p.add_argument("--dtype", choices=["bfloat16", "float32"], default="bfloat16")
    args = p.parse_args()

    model = load_model(args.dtype)
    emb = model.encode([args.text_a, args.text_b], prompt_name="sts", convert_to_numpy=True)
    print(format_result(args.text_a, args.text_b, cosine(emb[0], emb[1])))


if __name__ == "__main__":
    main()
