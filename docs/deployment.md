# Deployment (Hetzner CX43 + Coolify)

Nothing here has been run against a real server yet. It is the intended setup.

## What runs where

- **Web**: one Docker container (this repo's `Dockerfile`), ~150 MB image, Node 24, static pages served by Next.js standalone. No database, no volumes.
- **Model**: not on the web server in v0.1. No model results are bundled. Authorized users can generate evaluation files locally.

## Coolify

1. Create the public GitHub repository (maintainer action) and push `main`.
2. In Coolify: *New resource → Public/Private repository → Dockerfile* build pack, branch `main`, Dockerfile path `/Dockerfile`, port `3000`.
3. Build-time variables (they are baked into the static pages):
   - `NEXT_PUBLIC_SITE_URL=https://<your-domain>`
   - `NEXT_PUBLIC_REPO_URL=https://github.com/<owner>/<repo>`
4. Domain: set it in Coolify; it provisions TLS (Let's Encrypt) through its proxy.
5. Health check path: `/robots.txt`.
6. Do **not** set `HF_TOKEN` on the web server; it is not needed.

Avoid a domain containing "bilge" (trademark policy, see `docs/licensing.md`).

## Plain Docker

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.org -t acik-zeka-web .
docker run -p 3000:3000 --read-only --tmpfs /tmp --tmpfs /app/web/.next/cache acik-zeka-web
```

or `docker compose up --build`.

## Updating results

```bash
python scripts/generate_embeddings.py all
python scripts/validate_data.py && python scripts/run_evaluations.py
git add data/evaluations && git commit -m "data: refresh precomputed results"
```

Push → Coolify rebuilds.

## Optional live inference later

Run `services/inference` on a separate machine with enough memory, bind it to a private network, put a reverse proxy with rate limiting in front, then add a server-side route in `web/` that forwards to it. Update the privacy page before enabling.
