"""RAG getirme katmanı: parçala, embed et, en yakın k parçayı bul, LLM prompt'unu YAZDIR.

Metin üretme adımı yoktur; çıktıdaki prompt'u kendi seçtiğiniz modele verin.
"""
from __future__ import annotations

import argparse

from lib import build_prompt, load_dir, top_k, validate_k

MODEL_ID = "BILGEM-AI/Bilge-embedding-1B"
# 2026-12-12'de Hugging Face API ile doğrulanan sürüm; yalnızca yeniden inceleme sonrası değiştirin.
MODEL_REVISION = "fe3d333f21dca7dc28d62bffc9d9a8660f2efd16"

SAMPLE_DOCS = [
    ("örnek-1", "Mimar Sinan, Süleymaniye Camii ve Selimiye Camii gibi eserleri tasarlamış Osmanlı mimarıdır."),
    ("örnek-2", "Selimiye Camii Edirne'dedir ve Sinan'ın ustalık eseri olarak anılır."),
    ("örnek-3", "Fotosentez, bitkilerin ışık enerjisini kullanarak karbondioksit ve sudan şeker üretmesidir."),
    ("örnek-4", "Türk kahvesi, ince çekilmiş kahvenin cezvede su ile pişirilmesiyle hazırlanır."),
]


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
    p.add_argument("question", help="Soru")
    p.add_argument("--dir", help="İndekslenecek .txt/.md klasörü (verilmezse örnek belgeler)")
    p.add_argument("-k", type=int, default=3, help="Prompt'a girecek parça sayısı")
    p.add_argument("--dtype", choices=["bfloat16", "float32"], default="bfloat16")
    args = p.parse_args()

    chunks = load_dir(args.dir) if args.dir else SAMPLE_DOCS
    k = validate_k(args.k, len(chunks))

    model = load_model(args.dtype)
    chunk_vecs = model.encode_document([t for _, t in chunks], convert_to_numpy=True)
    query_vec = model.encode_query(args.question, convert_to_numpy=True)

    hits = top_k(query_vec, chunk_vecs, k)
    contexts = [chunks[i] for i, _ in hits]
    print(build_prompt(args.question, contexts))


if __name__ == "__main__":
    main()
