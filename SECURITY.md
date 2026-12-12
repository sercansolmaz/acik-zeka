# Security policy

## Reporting a vulnerability

Please **do not open a public issue** for security problems. Use GitHub's private vulnerability reporting ("Security" tab → "Report a vulnerability") on this repository. We aim to acknowledge reports within 7 days.

If you accidentally committed a token (for example a Hugging Face `HF_TOKEN`), revoke it at huggingface.co/settings/tokens first, then tell us.

## Scope and design notes

- The website is statically generated. It has no accounts, no database and no user uploads.
- Contributed Markdown is rendered with raw HTML disabled and sanitized (`rehype-sanitize`); `javascript:` links are removed. Tests: `web/tests/security.test.ts`.
- JSON-LD is serialized with `<` escaped.
- Security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`.
- Secrets: `HF_TOKEN` is read only from the environment / Hugging Face login by Python scripts. It is never sent to the browser (no `NEXT_PUBLIC_` variable holds a secret). CI runs gitleaks.
- The model needs `trust_remote_code=True`. Our loader refuses to run the remote modeling file until a human has reviewed it and its SHA-256 is recorded in `services/inference/remote_code_review.json` (see `services/inference/README.md`). Run models in an isolated environment (separate virtualenv, no secrets in the environment besides `HF_TOKEN`).
- The optional live inference service accepts text only (no URLs → no SSRF surface), enforces input length, per-IP rate limits and timeouts, and does not log request bodies. It is disabled by default.

## Supported versions

Only the latest release on `main` receives fixes.
