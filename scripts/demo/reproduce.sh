#!/bin/bash
# Regenerates the /demo/ data from synthetic OTLP with Kyde Score v0.13.8:
# src/data/demo-bundle.json and public/demo/incident.json: five agents, their
# scores, Slack messages and mails, and one signed incident. A fresh Ed25519
# demo key is made and destroyed on every run, so signatures and the pinned
# demo key ID change; the page pins the key from the bundle at build time.
# Override SCORE_REPO and PYTHON for another machine (Score at tag v0.13.8).
set -euo pipefail
out=$(cd "$(dirname "$0")" && pwd -P)
site=$(cd "$out/../.." && pwd -P)
repo=${SCORE_REPO:-/Users/home/Code/02-Kyde/04-kyde-score-import}
python=${PYTHON:-/Users/home/Code/02-Kyde/04-kyde-score-demo-14d/.venv/bin/python}
tmp=$(mktemp -d "$out/run.XXXXXXXX")
trap 'rm -rf "$tmp"' EXIT
env -i HOME="$tmp" TMPDIR="$tmp" PATH=/opt/homebrew/bin:/usr/bin:/bin TZ=UTC \
 SCORE_DB="$tmp/demo.db" SCORE_BASELINE_KEY="$tmp/demo.key" KYDE_HOOK_OFFLINE=1 \
 PYTHONPATH="$repo/src" "$python" -B "$out/gen.py"
node "$repo/tests/verify_record.mjs" < "$tmp/incident.json"
node "$out/check-demo.mjs" "$site/public/verify/verify.js" "$tmp/demo-bundle.json" "$tmp/incident.json"
mv "$tmp/incident.json" "$site/public/demo/incident.json"
mv "$tmp/demo-bundle.json" "$site/src/data/demo-bundle.json"
echo "Verified Python and WebCrypto. $site/src/data/demo-bundle.json"
