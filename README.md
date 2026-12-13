# Açık Zekâ · Open Intelligence

> A model has been released. Now let's build together.

An independent, free and open-source community platform around **BİLGE**, the Turkish-first language model family released by TÜBİTAK BİLGEM: learn what the models are, see how they really behave on hard Turkish, build with them and contribute back.

**[Türkçe README](README.tr.md)**

> **Independence notice.** This project is **not an official product of TÜBİTAK or TÜBİTAK BİLGEM** and is not endorsed, sponsored or certified by them. "Bilge" is used only to identify the models. Official channels: [bilge.gov.tr](https://bilge.gov.tr), [huggingface.co/BILGEM-AI](https://huggingface.co/BILGEM-AI).
>
> **Built with Bilge** — https://bilge.gov.tr/license

## Status: v0.1.0 pre-release — "BİLGE model integration pending"

| Area | State |
|---|---|
| Website (TR/EN): models, learn, lab, build, datasets, showcase, contribute | ✅ builds, tested |
| Model and dataset catalogs | ✅ sourced, verified 2026-12-12 |
| Guides | ✅ 13 in TR and EN (code not yet run on this site; marked as such) |
| Code recipes | ✅ 4 (unit-tested without the model) |
| Turkish Meaning Lab UI | ✅ — shows **"model test pending"** until real results exist |
| Real Bilge-embedding-1B run | ⛔ blocked: requires authorized model access |
| Open Turkish Meaning Dataset | 100 records, **all drafts** (LLM-drafted, not yet human-reviewed) |

No score on the site is typed by hand. Lab numbers appear only after `scripts/generate_embeddings.py` has run the real model, and every result carries model revision, library versions, device, dtype and date.

## 5-minute quickstart

Requirements: Node 22+ (24 recommended), Python 3.12 (only for data/model tools), [uv](https://docs.astral.sh/uv/) optional.

```bash
git clone https://github.com/sercansolmaz/acik-zeka.git && cd acik-zeka
cd web && npm ci && npm run dev            # http://localhost:3000 → redirects to /tr or /en
```

[Run local checks](docs/local-checks.md) with `bash scripts/check-local.sh`. GitHub pushes and pull requests do not trigger CI. Individual commands:

```bash
cd web && npm run lint && npm run typecheck && npm test && npm run build
cd .. && uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python -r services/inference/requirements.txt
.venv/bin/python scripts/validate_data.py && .venv/bin/python -m pytest
```

Run the real model (optional, ~2.5 GB download, your own Hugging Face account):

```bash
# 1) accept the license yourself at https://huggingface.co/BILGEM-AI/Bilge-embedding-1B
hf auth login
.venv/bin/python scripts/generate_embeddings.py check            # review the remote code first
.venv/bin/python scripts/generate_embeddings.py check --approve-remote-code --reviewer "Your Name"
.venv/bin/python scripts/generate_embeddings.py all
.venv/bin/python scripts/run_evaluations.py
```

## Repository

```
web/                 Next.js 16.5 site (App Router, TypeScript strict, Tailwind 4)
data/                catalogs, meaning dataset, search corpus, precomputed results, JSON Schemas
content/             guides and pages in tr/ and en/
examples/            similarity, semantic-search, clustering, rag-starter
scripts/             validate_data, generate_embeddings, run_evaluations, export_dataset, review_meaning
services/inference/  model loader with remote-code review gate, optional FastAPI live service
docs/                research, architecture, licensing, evaluation methodology, roadmap, deployment
```

See [docs/architecture.md](docs/architecture.md) for why this is simpler than a full monorepo.

## Contributing

No account on our side: everything goes through GitHub issue forms and pull requests. Non-technical contributions (an idiom, a test question, a typo) are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/good-first-issues.md](docs/good-first-issues.md).

## Licenses

- Code: [MIT](LICENSE)
- Original data and content (`data/meaning`, `data/search`, `content/`): CC BY 4.0
- BİLGE models: their own licenses (bilge-community-1.0; Gemma terms for the translation model) — see [docs/licensing.md](docs/licensing.md). Weights are never stored in this repository.
- Third parties: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

Founder: Sercan Solmaz. Cite with [CITATION.cff](CITATION.cff).
