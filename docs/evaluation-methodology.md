# Evaluation methodology

## Labels

- **Official claim**: numbers from BİLGEM's model card (e.g. TR-TEB 68.22 mean-by-type). Shown on model pages with a link. Not reproduced by us.
- **Independent test (official score)**: our runs on records with `status = human-reviewed`.
- **Independent test (unofficial)**: our runs on draft / pending records, or on LLM-drafted relevance labels. Always shown separately.

## Meaning choice task

For each record, the anchor and every option are embedded with `prompt_name="sts"` on both sides (the model card's instruction for symmetric similarity). Options are ranked by cosine similarity. The model is "correct" if the reference option ranks first. Accuracy = correct / evaluated. Ties are broken by option order (first wins), which is reported.

Cosine similarity is a relative closeness measure. It is not a probability, a percentage or an accuracy, and the site never presents it as one.

## Semantic search

Documents are embedded with `encode_document` (no instruction, `title + "\n" + text`), queries with `encode_query` (the model card's retrieval instruction). We report recall@1, recall@3 and MRR@10 against `data/search/queries.json`. The relevance labels were drafted with an LLM and are unofficial until reviewed.

## Reproducibility

Each result file stores: model id, 40-char revision, torch / transformers / sentence-transformers / numpy / python versions, device, dtype, run time, script and prompt. Re-run with:

```bash
python scripts/generate_embeddings.py all --device cpu --dtype float32
python scripts/run_evaluations.py
```

bfloat16 vs float32 and CPU vs MPS vs CUDA can change scores in the third or fourth decimal; compare runs only with the same settings.

## Human vs BİLGE

Human answers stay in the browser; we collect no human scores in v0.1. A shared link contains only the question id and the chosen option.
