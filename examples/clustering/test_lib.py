import importlib.util
from pathlib import Path

import numpy as np
import pytest

_here = Path(__file__).parent


def _load(name: str, file: str):
    spec = importlib.util.spec_from_file_location(name, _here / file)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


lib = _load("clustering_lib", "lib.py")


def test_validate_k():
    assert lib.validate_k(3, 5) == 3
    for k, n in [(1, 5), (6, 5), (2, 1)]:
        with pytest.raises(ValueError):
            lib.validate_k(k, n)


def test_group_by_label():
    g = lib.group_by_label(["a", "b", "c"], [1, 0, 1])
    assert g == {0: ["b"], 1: ["a", "c"]}
    assert list(g) == [0, 1]
    with pytest.raises(ValueError):
        lib.group_by_label(["a"], [0, 1])


def test_read_lines():
    assert lib.read_lines("bir\n\n  iki  \n") == ["bir", "iki"]


def test_kmeans_separates_blobs(monkeypatch):
    pytest.importorskip("sklearn")
    monkeypatch.setitem(__import__("sys").modules, "lib", lib)  # main.py `from lib import ...` kullanır
    main = _load("clustering_main", "main.py")  # torch/ST yalnızca model yüklenirken içe aktarılır
    x = np.array([[0.0, 0.0], [0.1, 0.0], [10.0, 10.0], [10.1, 10.0]])
    labels = main.cluster_embeddings(x, 2)
    assert labels[0] == labels[1] and labels[2] == labels[3] and labels[0] != labels[2]
