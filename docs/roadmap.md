# Roadmap

## v0.1.0 (this release — pre-release until the model run is done)

Done: bilingual site, sourced model and dataset catalogs, 13 guides (TR+EN), 4 recipes, Lab UI with provenance and pending states, Open Turkish Meaning Dataset v0.1 (100 drafts), contribution forms, CI, Docker.

Blocking for a full v0.1.0:
- Run Bilge-embedding-1B once (requires authorized model access) and commit precomputed results.
- Human review of ≥ 20 meaning records.
- Create the public repository; set real `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_REPO_URL`.

## v0.2

- Human review flow at scale: review assignments via issues, two-reviewer rule for disputed items, reviewer credits page generated from the dataset.
- Extend Open Turkish Meaning to 300 records; regional varieties; human-written records.
- Tokenizer Lab with user input (client-side tokenizer via transformers.js, if the license and file size allow).
- Live similarity (opt-in, rate-limited) behind a server route.
- Hardware matrix: M1 Max, M1 16 GB, CPU-only Linux, one CUDA GPU.
- Contributors page generated from git history (no fake profiles).
- Local document search desktop recipe.
- Lighthouse / axe CI for accessibility.
- Pin GitHub Actions to commit SHAs and lock Python CI dependencies.
- Markdown sanitizer: restore rehype-sanitize's `clobberPrefix` and prefix heading anchors, before any non-maintainer content is rendered.

## Later

Translation Lab (when hardware allows the 27B model or an official smaller variant), BİLGE Instruct integration when released, model comparisons on the meaning set, MCP server, Python and TypeScript SDKs, optimisation guides (quantisation, ONNX) with measured results, expanded Meaning Atlas, human corrections, Hugging Face dataset releases, DOI and a technical report.
