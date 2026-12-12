"""Saf mantık: k doğrulama, etiketleri gruplama. KMeans çağrısı main.py'dedir."""
from __future__ import annotations


def validate_k(k: int, n: int) -> int:
    """2 <= k <= n olmalı (n: metin sayısı); aksi halde ValueError."""
    if n < 2:
        raise ValueError("Kümeleme için en az 2 metin gerekir.")
    if k < 2:
        raise ValueError("k en az 2 olmalı.")
    if k > n:
        raise ValueError(f"k ({k}) metin sayısından ({n}) büyük olamaz.")
    return k


def read_lines(text: str) -> list[str]:
    """Boş olmayan satırları metin olarak döndürür (dosya girdisi için)."""
    return [ln.strip() for ln in text.splitlines() if ln.strip()]


def group_by_label(texts: list[str], labels: list[int]) -> dict[int, list[str]]:
    """Küme etiketine göre metinleri gruplar; anahtarlar artan sırada."""
    if len(texts) != len(labels):
        raise ValueError("texts ve labels aynı uzunlukta olmalı.")
    groups: dict[int, list[str]] = {}
    for t, lab in zip(texts, labels):
        groups.setdefault(int(lab), []).append(t)
    return dict(sorted(groups.items()))
