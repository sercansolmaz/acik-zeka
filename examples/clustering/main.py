"""Metinleri Bilge-embedding-1B (clustering prompt'u) ile embed edip KMeans ile kümeler."""
from __future__ import annotations

import argparse
import sys

from lib import group_by_label, read_lines, validate_k

MODEL_ID = "BILGEM-AI/Bilge-embedding-1B"
# 2026-12-12'de Hugging Face API ile doğrulanan sürüm; yalnızca yeniden inceleme sonrası değiştirin.
MODEL_REVISION = "fe3d333f21dca7dc28d62bffc9d9a8660f2efd16"

SAMPLE_TEXTS = [
    "Galatasaray ligde üst üste üçüncü galibiyetini aldı.",
    "Milli takım hazırlık maçında 2-1 kazandı.",
    "Basketbol ligi play-off eşleşmeleri belli oldu.",
    "Merkez Bankası politika faizini sabit tuttu.",
    "Enflasyon beklentilerin altında gerçekleşti.",
    "Borsa günü yükselişle tamamladı.",
    "Yeni nesil işlemci daha az enerjiyle daha hızlı çalışıyor.",
    "Yapay zekâ modelleri açık kaynak olarak yayımlandı.",
    "Telefon üreticisi katlanabilir ekranlı modelini tanıttı.",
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


def cluster_embeddings(embeddings, k: int, seed: int = 0) -> list[int]:
    """scikit-learn KMeans ile küme etiketleri döndürür."""
    from sklearn.cluster import KMeans

    return [int(x) for x in KMeans(n_clusters=k, random_state=seed, n_init=10).fit_predict(embeddings)]


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--file", help="Satır başına bir metin içeren dosya (verilmezse örnek metinler)")
    p.add_argument("-k", type=int, default=3, help="Küme sayısı")
    p.add_argument("--dtype", choices=["bfloat16", "float32"], default="bfloat16")
    args = p.parse_args()

    if args.file:
        with open(args.file, encoding="utf-8") as f:
            texts = read_lines(f.read())
    else:
        texts = SAMPLE_TEXTS
    k = validate_k(args.k, len(texts))

    model = load_model(args.dtype)
    emb = model.encode(texts, prompt_name="clustering", convert_to_numpy=True)
    labels = cluster_embeddings(emb, k)
    for lab, items in group_by_label(texts, labels).items():
        print(f"Küme {lab} ({len(items)} metin)")
        for t in items:
            print(f"  - {t}")


if __name__ == "__main__":
    try:
        main()
    except ValueError as e:
        sys.exit(f"Hata: {e}")
