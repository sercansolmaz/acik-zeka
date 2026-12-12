# Accessibility checks

Target: WCAG 2.2 AA. Automated tools catch only part of that; a manual screen-reader pass is still open (see `docs/good-first-issues.md`).

## Automated audit — 2026-12-12

- Tool: axe-core 4.14.1, rule sets `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`.
- Build: production (`next build` + `next start`), desktop viewport 1280 px, Chromium.
- Each page was checked twice: light theme and dark theme.

| Page | Light | Dark |
|---|---|---|
| /tr | 0 violations | 0 violations |
| /tr/models/bilge-embedding-1b | 0 | 0 |
| /en/models | 0 | 0 |
| /tr/learn/rag-nedir | 0 | 0 |
| /tr/lab/similarity | 0 | 0 |
| /tr/lab/search | 0 | 0 |
| /tr/lab/human-vs-ai | 0 | 0 |
| /tr/lab/tokenizer | 0 | 0 |
| /tr/build | 0 | 0 |
| /tr/datasets | 0 | 0 |
| /tr/contribute | 0 | 0 |
| /tr/showcase | 0 | 0 |
| /en/about | 0 | 0 |

Lab pages were audited in their current state (no model results yet). Pages with real results must be audited again after they are generated.

## Manual checks done

- Skip link and visible focus ring with keyboard only (Tab / Shift+Tab).
- Mobile menu at 375 px.
- Dark theme contrast by eye.

## Not done yet

- Screen-reader pass (VoiceOver / NVDA).
- axe in CI (roadmap).
- Mobile-viewport axe run.
