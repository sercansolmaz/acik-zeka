"""Saf mantık: model gerektirmez, doğrudan test edilebilir."""
from __future__ import annotations

import numpy as np


def cosine(a: np.ndarray, b: np.ndarray) -> float:
    """İki vektörün kosinüs benzerliği, [-1, 1] aralığında. Sıfır vektör için ValueError."""
    a = np.asarray(a, dtype=np.float64)
    b = np.asarray(b, dtype=np.float64)
    if a.shape != b.shape or a.ndim != 1:
        raise ValueError("Vektörler aynı boyutta ve tek boyutlu olmalı.")
    na, nb = np.linalg.norm(a), np.linalg.norm(b)
    if na == 0 or nb == 0:
        raise ValueError("Sıfır vektörün kosinüs benzerliği tanımsızdır.")
    return float(np.dot(a, b) / (na * nb))


def format_result(text_a: str, text_b: str, score: float) -> str:
    """Skoru yüzde ya da doğruluk olarak DEĞİL, ham kosinüs değeri olarak yazar."""
    return f"A: {text_a}\nB: {text_b}\nkosinüs benzerliği: {score:.4f}"
