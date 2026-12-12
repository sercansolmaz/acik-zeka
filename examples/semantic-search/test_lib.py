import importlib.util
from pathlib import Path

import numpy as np
import pytest

_spec = importlib.util.spec_from_file_location("semsearch_lib", Path(__file__).with_name("lib.py"))
lib = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(lib)


def test_chunk_respects_size_and_keeps_text():
    text = "\n\n".join(["a" * 600, "b" * 600, "c" * 600])
    chunks = lib.chunk_text(text, size=1500)
    assert all(len(c) <= 1500 for c in chunks)
    assert len(chunks) == 2
    assert "".join(chunks).replace("\n", "") == "a" * 600 + "b" * 600 + "c" * 600


def test_chunk_splits_long_paragraph():
    chunks = lib.chunk_text("x" * 3200, size=1500)
    assert [len(c) for c in chunks] == [1500, 1500, 200]


def test_chunk_empty_and_bad_size():
    assert lib.chunk_text("  \n\n ") == []
    with pytest.raises(ValueError):
        lib.chunk_text("a", size=0)


def test_top_k_orders_by_cosine():
    docs = np.array([[0.0, 1.0], [1.0, 0.0], [1.0, 1.0]])
    res = lib.top_k(np.array([1.0, 0.1]), docs, 2)
    assert [i for i, _ in res] == [1, 2]
    assert res[0][1] > res[1][1]


def test_validate_k():
    assert lib.validate_k(10, 3) == 3
    with pytest.raises(ValueError):
        lib.validate_k(0, 3)


def test_load_dir_only_txt_md(tmp_path):
    (tmp_path / "a.txt").write_text("merhaba", encoding="utf-8")
    (tmp_path / "b.md").write_text("dünya", encoding="utf-8")
    (tmp_path / "c.py").write_text("x", encoding="utf-8")
    assert lib.load_dir(tmp_path) == [("a.txt", "merhaba"), ("b.md", "dünya")]
    with pytest.raises(ValueError):
        lib.load_dir(tmp_path / "yok")
