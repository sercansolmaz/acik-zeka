import importlib.util
from pathlib import Path

import numpy as np
import pytest

_spec = importlib.util.spec_from_file_location("rag_lib", Path(__file__).with_name("lib.py"))
lib = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(lib)


def test_chunk_text_limits():
    chunks = lib.chunk_text("\n\n".join(["a" * 900, "b" * 900]), size=1500)
    assert len(chunks) == 2 and all(len(c) <= 1500 for c in chunks)
    assert lib.chunk_text("") == []


def test_top_k_and_clamp():
    m = np.array([[1.0, 0.0], [0.0, 1.0], [0.7, 0.7]])
    res = lib.top_k(np.array([0.0, 1.0]), m, 10)
    assert [i for i, _ in res] == [1, 2, 0]
    with pytest.raises(ValueError):
        lib.top_k(np.array([1.0, 0.0]), m, 0)


def test_build_prompt_contains_question_and_numbered_sources():
    prompt = lib.build_prompt("Selimiye nerede?", [("a.md", "Edirne'dedir."), ("b.txt", "Sinan yaptı.")])
    assert "Soru: Selimiye nerede?" in prompt
    assert "[1] (kaynak: a.md)\nEdirne'dedir." in prompt
    assert "[2] (kaynak: b.txt)" in prompt


def test_build_prompt_rejects_empty_question():
    with pytest.raises(ValueError):
        lib.build_prompt("  ", [])


def test_load_dir(tmp_path):
    (tmp_path / "x.md").write_text("bir\n\niki", encoding="utf-8")
    assert lib.load_dir(tmp_path) == [("x.md", "bir\n\niki")]
