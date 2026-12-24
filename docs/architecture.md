# Architecture

## Project layout

The web application lives in `web/`. The Python tools share the data files in this repository.

- `web/src/lib/schemas.ts` defines the Zod schemas. Python validates data against exported JSON Schema files in `data/schemas/`. The local check script verifies that both versions agree.
- `web/src/components/ui.tsx` contains shared interface components.
- Contributors write Markdown with frontmatter. The renderer sanitizes the output.
- The `[lang]` route uses typed dictionaries in `web/src/i18n` for English and Turkish.

The static site reads versioned content directly from the repository. It requires no database or user accounts.


```
data/         JSON/JSONL catalogs, meaning dataset, search corpus, optional evaluation files, JSON Schemas
content/      tr/ and en/ guides (learn/) and pages (about, privacy)
examples/     runnable recipes (each: README, requirements, main.py, lib.py, tests, recipe.json)
scripts/      validate_data, generate_embeddings, run_evaluations, export_dataset, review_meaning
services/inference/   model loader with remote-code review gate; optional FastAPI live service
web/          Next.js 16.5 App Router site (TypeScript strict, Tailwind 4)
docs/         research, architecture, licensing, evaluation methodology, roadmap, deployment, hardware results
```

## Web

- Next.js 16.5 App Router, all pages statically generated with `generateStaticParams` (`cacheComponents` off: content only changes on deploy).
- `src/proxy.ts` redirects `/` and locale-less paths to `/tr` or `/en` using `Accept-Language` (Turkish default).
- Data is read from `../data` and `../content` at build time through `src/lib/data.ts` / `src/lib/content.ts`, validated with Zod. Invalid data fails the build.
- Brand name, URLs and attribution live in `src/config/site.ts`.
- SEO/GEO: canonical + hreflang (`lib/seo.ts`), `sitemap.xml`, `robots.txt`, RSS per locale (`/[lang]/rss.xml`), dynamic OG images (`/og`), JSON-LD (WebSite, TechArticle, SoftwareSourceCode, Dataset), `llms.txt`.
- Output: `standalone` for Docker.

## Model layer and run modes

1. **Optional precomputation (no results shipped).** `scripts/generate_embeddings.py` runs the real model and writes `data/evaluations/*.json`. Each file records model, revision, library versions, device, dtype, prompt and time. The site reads these files; if a file is missing the page shows "model test pending". Nothing on the site computes or invents scores.
2. **Local.** Users run `examples/*` or the script on their own machine.
3. **Live (off).** `services/inference/app.py` (FastAPI) with limits. The web app does not call it in v0.1. To enable later: deploy the service privately, add a server-side route handler that forwards to it (never expose the token or the service URL to the client), and update the privacy page first.

## Data integrity rules

- Zod/JSON Schema validation, duplicate-ID checks, license fields (`scripts/validate_data.py`, `web/tests`).
- `human-reviewed` requires a named reviewer. Only those records feed the official score.
- Result files must reference existing records and carry provenance; files mentioning mock/sample data fail validation.
