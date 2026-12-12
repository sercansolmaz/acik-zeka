# Third-party notices

Checked on 2026-12-12. Versions are those in `web/package-lock.json` and the Python environment used for development.

## Models (not distributed in this repository)

| Component | License | Use here |
|---|---|---|
| BILGEM-AI/Bilge-embedding-1B (rev. fe3d333f) | TÜBİTAK Bilge Community License 1.0 (Apache-2.0 + Additional Terms) | Downloaded by the user at run time to produce precomputed Lab results. Outputs are published with "Built with Bilge — https://bilge.gov.tr/license". |
| dbmdz/bert-base-turkish-cased (tokenizer only) | MIT | Tokenizer Lab comparison |
| Qwen/Qwen2.5-0.5B (tokenizer only) | Apache-2.0 | Tokenizer Lab comparison |

## Web runtime dependencies (npm)

| Package | License |
|---|---|
| next 16.5.1, react / react-dom 19.3.1 | MIT |
| next-themes, zod, clsx, tailwind-merge, server-only | MIT |
| unified, remark-parse, remark-gfm, remark-rehype, rehype-slug, rehype-sanitize, rehype-stringify, gray-matter | MIT |
| lucide-react | ISC |
| class-variance-authority | Apache-2.0 |
| tailwindcss (build) | MIT |

Fonts: IBM Plex Sans and IBM Plex Mono, SIL Open Font License 1.1, self-hosted via `next/font`.

## Python dependencies

torch (BSD-3-Clause), transformers (Apache-2.0), sentence-transformers (Apache-2.0), huggingface_hub (Apache-2.0), numpy (BSD-3-Clause), scikit-learn (BSD-3-Clause), jsonschema (MIT), fastapi (MIT), uvicorn (BSD-3-Clause), pytest (MIT).

## Data

No third-party dataset is copied into this repository. The Datasets page links to sources on Hugging Face; each keeps its own license.

## Design references

shadcn/ui's approach (copyable component primitives) inspired `web/src/components/ui.tsx`; no shadcn/ui source was copied. prompts.chat inspired the code/data license split and central brand config; no code or content was copied.
