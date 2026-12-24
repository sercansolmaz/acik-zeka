# Açık Zekâ · Open Intelligence

> **Açık Zekâ bağımsız bir açık kaynak projesidir. TÜBİTAK veya TÜBİTAK BİLGEM ile resmî bir bağlantısı yoktur.**
>
> **Açık Zekâ is an independent open-source project with no official affiliation with TÜBİTAK or TÜBİTAK BİLGEM.** Neither institution produced, endorsed or sponsored this project.

[Visit the site](https://sercansolmaz.github.io/acik-zeka/) · [Türkçe README](README.tr.md) · [Portable version](docs/portable-tr.md)

Explore Turkish language exercises, search documents and compare texts in your browser. The published tools do not run BİLGE. The simulations are teaching examples. This release contains no BİLGE evaluation results produced by the project.

The name BİLGE identifies the models developed by TÜBİTAK BİLGEM. This repository does not distribute model weights. [Official model information](https://www.bilge.gov.tr/) · [Model licenses](https://www.bilge.gov.tr/license/)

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

Exercise scores reflect user answers. BİLGE measurements require authorized access and a verified model run.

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
data/                catalogs, meaning dataset, search corpus, optional evaluation files, JSON Schemas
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
