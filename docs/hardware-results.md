# Hardware results

Only measured results go here. Each row needs: date, device, OS, Python, torch / transformers / sentence-transformers versions, model revision, dtype, load time, time for the Lab run, peak memory if measured, and whether outputs matched a reference run.

| Date | Device | dtype | Status | Notes |
|---|---|---|---|---|
| 2026-12-12 | MacBook Pro M1 Max, 64 GB (MPS) | bfloat16 | **not run** | Model files not accessible yet: no Hugging Face token on the machine. Environment prepared: Python 3.12, torch 2.15.0, transformers 4.57.6, sentence-transformers 5.7.0; `torch.backends.mps.is_available() == True`. |
| — | Mac mini M1, 16 GB | — | not run | |
| — | Hetzner CX43 (CPU) | — | not run | Web hosting only; model not planned there in v0.1 |
| — | CUDA GPU | — | not run | |

How to add a row: run `python scripts/generate_embeddings.py all --device <dev> --dtype <dtype>` and copy the `run` block from the output files; time the run with `/usr/bin/time -l` (macOS) or `/usr/bin/time -v` (Linux).
