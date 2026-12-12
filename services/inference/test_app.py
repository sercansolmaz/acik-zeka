"""Service tests without the model: the encoder dependency is replaced by a stub.

The stub returns fixed unit vectors only to exercise limits and wiring; no output of
these tests is ever written to data/ or shown on the website.
"""
import time

import pytest
from fastapi.testclient import TestClient

import app as service


@pytest.fixture()
def client():
    service.app.dependency_overrides[service.get_encoder] = lambda: (lambda texts: [[1.0, 0.0], [0.6, 0.8]])
    service.limiter.hits.clear()
    yield TestClient(service.app)
    service.app.dependency_overrides.clear()


def test_health_reports_disabled_by_default(client):
    assert client.get("/health").json() == {"ok": True, "live": False}


def test_similarity_returns_cosine_and_provenance(client):
    r = client.post("/v1/similarity", json={"a": "Yarın görüşürüz.", "b": "Yarın buluşuruz."})
    assert r.status_code == 200
    body = r.json()
    assert body["score"] == pytest.approx(0.6)
    assert body["revision"] == service.__dict__.get("MODEL_REVISION", body["revision"])
    assert "not a percentage" in body["note"]


def test_rejects_too_long_input(client):
    r = client.post("/v1/similarity", json={"a": "x" * (service.MAX_CHARS + 1), "b": "y"})
    assert r.status_code == 422


def test_rejects_empty_input(client):
    assert client.post("/v1/similarity", json={"a": "", "b": "y"}).status_code == 422


def test_rate_limit(client):
    service.limiter.per_minute = 2
    try:
        codes = [client.post("/v1/similarity", json={"a": "a", "b": "b"}).status_code for _ in range(3)]
    finally:
        service.limiter.per_minute = service.RATE_PER_MIN
    assert codes == [200, 200, 429]


def test_disabled_without_override():
    service.limiter.hits.clear()
    r = TestClient(service.app).post("/v1/similarity", json={"a": "a", "b": "b"})
    assert r.status_code == 503


def test_rate_limiter_window():
    t = [0.0]
    rl = service.RateLimiter(1, clock=lambda: t[0])
    assert rl.allow("ip") and not rl.allow("ip")
    t[0] = 61.0
    assert rl.allow("ip")
    _ = time


def test_busy_when_all_slots_in_use(client):
    taken = [service._slots.acquire(blocking=False) for _ in range(service.MAX_CONCURRENT)]
    try:
        assert all(taken)
        r = client.post("/v1/similarity", json={"a": "a", "b": "b"})
        assert r.status_code == 503
    finally:
        for _ in taken:
            service._slots.release()
    assert client.post("/v1/similarity", json={"a": "a", "b": "b"}).status_code == 200


def test_rate_limiter_drops_idle_keys():
    t = [0.0]
    rl = service.RateLimiter(5, clock=lambda: t[0])
    rl.MAX_KEYS = 3
    for ip in ("a", "b", "c"):
        rl.allow(ip)
    t[0] = 120.0
    assert rl.allow("d")
    assert set(rl.hits) == {"d"}
