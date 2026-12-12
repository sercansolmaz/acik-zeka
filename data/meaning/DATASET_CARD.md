---
language:
  - tr
license: cc-by-4.0
pretty_name: Open Turkish Meaning Dataset
task_categories:
  - multiple-choice
  - sentence-similarity
size_categories:
  - n<1K
tags:
  - turkish
  - semantics
  - idioms
  - evaluation
---

# Open Turkish Meaning Dataset (v0.1.0)

A small, original Turkish test set for checking whether a model places expressions with the same meaning close together in the places where Turkish is hard: idioms, proverbs, negation, suffixes, cultural expressions, colloquial speech, polysemy, word order and typos.

Part of [Açık Zekâ](../../README.md), an independent community project around TÜBİTAK BİLGEM's BİLGE models. Not an official TÜBİTAK product.

## Task

Each record has an `anchor` expression and 2–5 `options`. The reference answer (`answer`, 0-based) is the option closest in meaning to the anchor. Distractors deliberately share words with the anchor but differ in meaning.

For embedding models we score by ranking the options with cosine similarity (both sides encoded with the model's symmetric `sts` prompt); the model "chooses" the top-ranked option. This is a ranking, not generated text.

## Fields

| Field | Description |
|---|---|
| `id` | `otm-0001` … unique and stable |
| `language` | `tr` |
| `task` | `choice` |
| `category` | `idiom`, `proverb`, `semantic-similarity`, `negation`, `agglutination`, `cultural-context`, `colloquial`, `polysemy`, `word-order`, `typo` |
| `anchor`, `options`, `answer` | the item and its reference answer |
| `explanation` | `{tr, en}` why the reference is right and what the trap is |
| `source` | `original` or `public-domain` (e.g. proverbs) |
| `contributor` | `{type: human \| llm-assisted \| llm-generated, name}` |
| `license` | `CC-BY-4.0` |
| `status` | `draft`, `pending-review`, `human-reviewed`, `disputed` |
| `reviewers` | names of the people who reviewed the record |
| `createdAt`, `version` | date and dataset version |

JSON Schema: [`data/schemas/meaning-record.schema.json`](../schemas/meaning-record.schema.json).

## Provenance and review status (be careful)

All 100 records in v0.1.0 were **drafted with an LLM by the project maintainers** and are marked `contributor.type = "llm-generated"`, `status = "draft"`. They have **not** been reviewed by a human yet.

- Only `human-reviewed` records count toward official scores. Drafts are reported separately as unofficial.
- A record becomes `human-reviewed` only when a named person checks it (`scripts/review_meaning.py`).
- Reference answers in drafts may be wrong. Please report problems with the issue form.

## Exports

`python scripts/export_dataset.py` writes `dist/open-turkish-meaning/` with `all.jsonl`, `human-reviewed.jsonl`, `all.json`, this card, `CITATION.cff` and `LICENSE`, ready to upload to Hugging Face (upload is a manual step).

## Limitations

- Small (100 items); not a substitute for broad benchmarks such as TR-TEB.
- Written in standard Istanbul Turkish; regional varieties are under-represented.
- Some cultural expressions contain everyday religious formulae used as greetings; they are included as language use, not as statements of belief.

## License

CC BY 4.0. Contains no personal data, private messages or copyrighted text. Proverbs are traditional and in the public domain.

## Citation

See [CITATION.cff](CITATION.cff).
