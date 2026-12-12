"""Saf mantık: parçalama, en yakın k parça, prompt oluşturma. Model ve LLM gerektirmez."""
from __future__ import annotations

from pathlib import Path

import numpy as np

CHUNK_SIZE = 1500


def chunk_text(text: str, size: int = CHUNK_SIZE) -> list[str]:
    """Metni paragraf sınırlarını gözeterek en çok `size` karakterlik parçalara böler."""
    if size < 1:
        raise ValueError("size en az 1 olmalı.")
    chunks: list[str] = []
    current = ""
    for para in (p.strip() for p in text.split("\n\n")):
        if not para:
            continue
        while len(para) > size:
            if current:
                chunks.append(current)
                current = ""
            chunks.append(para[:size])
            para = para[size:]
        if current and len(current) + 2 + len(para) > size:
            chunks.append(current)
            current = ""
        current = f"{current}\n\n{para}" if current else para
    if current:
        chunks.append(current)
    return chunks


def load_dir(path: str | Path) -> list[tuple[str, str]]:
    """Klasördeki .txt/.md dosyalarını (özyinelemeli) parçalar; (kaynak, parça) listesi döner."""
    root = Path(path)
    if not root.is_dir():
        raise ValueError(f"Klasör bulunamadı: {root}")
    out: list[tuple[str, str]] = []
    for f in sorted(root.rglob("*")):
        if f.is_file() and f.suffix.lower() in {".txt", ".md"}:
            rel = f.relative_to(root).as_posix()
            out.extend((rel, c) for c in chunk_text(f.read_text(encoding="utf-8", errors="replace")))
    return out


def validate_k(k: int, n: int) -> int:
    """k >= 1 olmalı; n'den büyükse n'e indirilir."""
    if k < 1:
        raise ValueError("k en az 1 olmalı.")
    if n < 1:
        raise ValueError("Getirilecek parça yok.")
    return min(k, n)


def top_k(query_vec: np.ndarray, chunk_matrix: np.ndarray, k: int) -> list[tuple[int, float]]:
    """Kosinüs benzerliğine göre en yakın k parça: (indeks, skor), azalan sırada."""
    q = np.asarray(query_vec, dtype=np.float64)
    d = np.asarray(chunk_matrix, dtype=np.float64)
    k = validate_k(k, len(d))
    norms = np.linalg.norm(d, axis=1) * np.linalg.norm(q)
    if np.any(norms == 0):
        raise ValueError("Sıfır vektör kosinüs için tanımsızdır.")
    scores = d @ q / norms
    order = np.argsort(-scores, kind="stable")[:k]
    return [(int(i), float(scores[i])) for i in order]


def build_prompt(question: str, contexts: list[tuple[str, str]]) -> str:
    """Getirilen (kaynak, parça) çiftlerinden bir LLM'e verilecek prompt'u oluşturur."""
    if not question.strip():
        raise ValueError("Soru boş olamaz.")
    blocks = "\n\n".join(f"[{i}] (kaynak: {src})\n{text}" for i, (src, text) in enumerate(contexts, 1))
    return (
        "Aşağıdaki bağlamı kullanarak soruyu yanıtla. Yanıt bağlamda yoksa bilmediğini söyle. "
        "Kullandığın parçaların numarasını [1], [2] biçiminde belirt.\n\n"
        f"Bağlam:\n{blocks}\n\n"
        f"Soru: {question.strip()}\n"
        "Yanıt:"
    )
