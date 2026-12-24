#!/usr/bin/env bash
# Check a clean snapshot of the selected commit, never the working tree.
set -euo pipefail
root=$(git rev-parse --show-toplevel)
cd "$root"
online=false
if [[ ${1:-} == --online ]]; then online=true; shift; fi
rev=$(git rev-parse --verify --end-of-options "${1:-HEAD}^{commit}")
export PATH="$(git rev-parse --absolute-git-dir)/local-bin:$PATH"
export NEXT_TELEMETRY_DISABLED=1 HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1
export NEXT_PUBLIC_SITE_URL=https://example.org PYTHONDONTWRITEBYTECODE=1
unset HF_TOKEN GITHUB_TOKEN GH_TOKEN
python="$root/.venv/bin/python"
for tool in node npm gitleaks lychee; do
  command -v "$tool" >/dev/null || { echo "Missing $tool. See docs/local-checks.md" >&2; exit 1; }
done
[[ -x "$python" && -d web/node_modules ]] || { echo "Install project dependencies. See docs/local-checks.md" >&2; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
echo "Checking $rev"
git archive "$rev" | tar -x -C "$tmp"
cmp -s web/package-lock.json "$tmp/web/package-lock.json" || { echo 'Package lock differs from the selected commit.' >&2; exit 1; }
echo '[1/4] Secrets'
gitleaks git --no-banner --redact --log-opts="$rev" .
gitleaks dir --no-banner --redact "$tmp"
# The checks run in a temporary directory, without the caller's Git index.
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_PREFIX GIT_COMMON_DIR
cd "$tmp"
echo '[2/4] Markdown links'
flags=(--offline)
if $online; then flags=(--max-concurrency 4 --timeout 15 --max-retries 1); fi
# Resolve the official www host and trim a typographic closing quote in plain text.
lychee --remap '^https://bilge[.]gov[.]tr/([^%]*)(%E2%80%9D)?$ https://www.bilge.gov.tr/$1' --root-dir "$tmp/content" --fallback-extensions md --no-progress "${flags[@]}" --exclude 'localhost|example\.org|github\.com/sercansolmaz/acik-zeka' 'content/**/*.md' 'docs/**/*.md' '*.md' 'examples/**/*.md'
echo '[3/4] Data and Python'
"$python" scripts/validate_data.py
"$python" -m pytest
echo '[4/4] Web'
if [[ $(uname) == Darwin ]]; then
  cp -cR "$root/web/node_modules" web/ || cp -R "$root/web/node_modules/." web/node_modules/
else
  cp -R "$root/web/node_modules" web/
fi
cp -R data/schemas expected-schemas
cd web
npm run schemas
diff -ru ../expected-schemas ../data/schemas
npm run lint
npm run typecheck
npm test
npm run portable
gitleaks dir --no-banner --redact out
npm run build
if $online; then npm audit --omit=dev --audit-level=high; fi
echo "Local checks passed for $rev"
