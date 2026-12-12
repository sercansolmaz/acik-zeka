# services/inference

Model layer for **BILGEM-AI/Bilge-embedding-1B**, independent of the web app.

- `bilge_embed.py` — pinned model id + revision, official task prompts, device selection (cuda → mps → cpu), provenance block for result files, and the **remote-code review gate**.
- `app.py` — optional FastAPI live service (off unless `LIVE_INFERENCE=1`).
- `requirements.txt` — minimums from the model card; `transformers<5` because the model card's numbers and remote code were produced with 4.57.

## Setup

```bash
uv venv --python 3.12 .venv            # from the repository root
uv pip install --python .venv/bin/python -r services/inference/requirements.txt
```

1. Open https://huggingface.co/BILGEM-AI/Bilge-embedding-1B with **your own** account, read the license and accept it yourself.
2. `hf auth login` (or export `HF_TOKEN` in the shell; never commit it).

## Remote code review (`trust_remote_code=True`)

The model ships `modeling_llama_bidirect.py`, which runs on your machine when the model loads. The loader refuses to load until you have read it:

```bash
.venv/bin/python scripts/generate_embeddings.py check          # downloads only that file, prints its path and hash
# read the file: look for network calls, subprocess/os.system, file writes outside the cache, eval/exec
.venv/bin/python scripts/generate_embeddings.py check --approve-remote-code --reviewer "Your Name"
```

The approval (file, revision, sha256, reviewer, date) is stored in `remote_code_review.json` and committed. If the file changes upstream, or you bump `MODEL_REVISION`, the hash no longer matches and the loader stops again.

Isolation: use this dedicated virtualenv, keep no other secrets in the environment, and prefer a separate macOS user or container for first runs.

## Produce results

```bash
.venv/bin/python scripts/generate_embeddings.py all              # auto device, bfloat16 (model card setting)
.venv/bin/python scripts/generate_embeddings.py all --device cpu --dtype float32
```

## Live service (optional)

```bash
cd services/inference && LIVE_INFERENCE=1 ../../.venv/bin/uvicorn app:app --host 127.0.0.1 --port 8800
curl -s localhost:8800/v1/similarity -H 'content-type: application/json' -d '{"a":"Yarın görüşürüz.","b":"Yarın buluşalım."}'
```

Limits: `MAX_CHARS` (1000), `RATE_PER_MIN` (20 per IP), `TIMEOUT_S` (10). Request bodies are not logged.

## Tests

`python -m pytest` (from the repo root) — no model download; the encoder is stubbed.
