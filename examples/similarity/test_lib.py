import importlib.util
from pathlib import Path

import numpy as np
import pytest

_spec = importlib.util.spec_from_file_location("similarity_lib", Path(__file__).with_name("lib.py"))
lib = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(lib)


def test_identical_vectors():
    v = np.array([1.0, 2.0, 3.0])
    assert lib.cosine(v, v) == pytest.approx(1.0)


def test_orthogonal_and_opposite():
    assert lib.cosine(np.array([1.0, 0.0]), np.array([0.0, 1.0])) == pytest.approx(0.0)
    assert lib.cosine(np.array([1.0, 0.0]), np.array([-2.0, 0.0])) == pytest.approx(-1.0)


def test_invalid_inputs():
    with pytest.raises(ValueError):
        lib.cosine(np.zeros(3), np.ones(3))
    with pytest.raises(ValueError):
        lib.cosine(np.ones(3), np.ones(4))


def test_format_has_no_percent():
    out = lib.format_result("a", "b", 0.5)
    assert "0.5000" in out and "%" not in out
