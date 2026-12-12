"""Optional live inference service (run mode 3: "Live"). Off in v0.1.

    LIVE_INFERENCE=1 uvicorn app:app --host 127.0.0.1 --port 8800   (from services/inference/)

Safety defaults:
- input limits (MAX_CHARS per text, 2 texts per similarity call),
- per-IP rate limit (RATE_PER_MIN, in memory; put a real limiter in front for multi-instance),
- per-request timeout (TIMEOUT_S) plus a cap on concurrent model runs (MAX_CONCURRENT),
- request bodies are never logged or stored,
- no outbound requests from user input (no SSRF surface: the API takes text, never URLs).
"""
from __future__ import annotations

import asyncio
import os
import threading
import time
from collections import defaultdict, deque
from typing import Callable

from fastapi import Depends, FastAPI, HTTPException, Request
from pydantic import BaseModel, Field

MAX_CHARS = int(os.environ.get("MAX_CHARS", "1000"))
RATE_PER_MIN = int(os.environ.get("RATE_PER_MIN", "20"))
TIMEOUT_S = float(os.environ.get("TIMEOUT_S", "10"))
ENABLED = os.environ.get("LIVE_INFERENCE") == "1"
# A timed-out request cannot stop the model mid-computation, so cap how many run at once.
MAX_CONCURRENT = int(os.environ.get("MAX_CONCURRENT", "2"))
_slots = threading.BoundedSemaphore(MAX_CONCURRENT)


class SimilarityIn(BaseModel):
    a: str = Field(min_length=1, max_length=MAX_CHARS)
    b: str = Field(min_length=1, max_length=MAX_CHARS)


class SimilarityOut(BaseModel):
    score: float
    model: str
    revision: str
    prompt_name: str = "sts"
    note: str = "cosine similarity; not a percentage or accuracy"


class RateLimiter:
    MAX_KEYS = 10_000

    def __init__(self, per_minute: int, clock: Callable[[], float] = time.monotonic):
        self.per_minute = per_minute
        self.clock = clock
        self.hits: dict[str, deque[float]] = defaultdict(deque)

    def _sweep(self, now: float) -> None:
        for k in [k for k, q in self.hits.items() if not q or now - q[-1] > 60]:
            del self.hits[k]

    def allow(self, key: str) -> bool:
        now = self.clock()
        if key not in self.hits and len(self.hits) >= self.MAX_KEYS:
            self._sweep(now)
        q = self.hits[key]
        while q and now - q[0] > 60:
            q.popleft()
        if len(q) >= self.per_minute:
            return False
        q.append(now)
        return True


limiter = RateLimiter(RATE_PER_MIN)
_encoder: Callable[[list[str]], list[list[float]]] | None = None


def get_encoder() -> Callable[[list[str]], list[list[float]]]:
    """Lazily load the real model. Tests override this dependency."""
    global _encoder
    if not ENABLED:
        raise HTTPException(503, "Live inference is disabled on this server.")
    if _encoder is None:
        from bilge_embed import load_model

        loaded = load_model()
        _encoder = lambda texts: loaded.model.encode(texts, prompt_name="sts", normalize_embeddings=True).tolist()  # noqa: E731
    return _encoder


def rate_limit(request: Request) -> None:
    key = request.client.host if request.client else "unknown"
    if not limiter.allow(key):
        raise HTTPException(429, "Too many requests. Try again in a minute.")


app = FastAPI(title="Açık Zekâ inference", version="0.1.0", docs_url=None, redoc_url=None)


@app.get("/health")
def health() -> dict:
    return {"ok": True, "live": ENABLED}


@app.post("/v1/similarity", response_model=SimilarityOut, dependencies=[Depends(rate_limit)])
async def similarity(body: SimilarityIn, encode=Depends(get_encoder)) -> SimilarityOut:
    from bilge_embed import MODEL_ID, MODEL_REVISION

    if not _slots.acquire(blocking=False):
        raise HTTPException(503, "Server busy. Try again shortly.")

    def work() -> list[list[float]]:
        try:
            return encode([body.a, body.b])
        finally:
            _slots.release()  # only when the computation has really finished

    try:
        va, vb = await asyncio.wait_for(asyncio.to_thread(work), timeout=TIMEOUT_S)
    except asyncio.TimeoutError:
        raise HTTPException(504, "Inference timed out.") from None
    score = sum(x * y for x, y in zip(va, vb))
    return SimilarityOut(score=round(float(score), 6), model=MODEL_ID, revision=MODEL_REVISION)
