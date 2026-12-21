#!/usr/bin/env bash
# Deploys a single-file HTML site to Vercel production, after the orphan gate.
# Usage: tools/vercel/deploy.sh <index.html> <vercel-project-name>
# Steps: orphan-fix (in place) -> orphan-lint at 320-1440px -> POST /v13/deployments.
# Lint failure aborts the deploy. Override (not recommended): ORPHAN_LINT_SKIP=1.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FILE="${1:?usage: deploy.sh <index.html> <project>}"; PROJECT="${2:?usage: deploy.sh <index.html> <project>}"
[ -f "$FILE" ] || { echo "deploy: no such file $FILE" >&2; exit 2; }
if [ "${ORPHAN_LINT_SKIP:-0}" != "1" ]; then
  node "$HERE/orphan-fix.js" "$FILE"
  if ! node "$HERE/orphan-lint.js" "$FILE" --widths 320,375,414,768,1024,1280,1440; then
    echo "deploy: BLOCKED. Orphan lint failed. Reword the flagged lines and rerun." >&2; exit 1
  fi
fi
BODY="$(mktemp)"; trap 'rm -f "$BODY"' EXIT
python3 - "$FILE" "$PROJECT" > "$BODY" <<'PY'
import base64, json, sys
html = open(sys.argv[1], 'rb').read()
print(json.dumps({"name": sys.argv[2], "project": sys.argv[2], "target": "production",
  "files": [{"file": "index.html", "data": base64.b64encode(html).decode(), "encoding": "base64"}],
  "projectSettings": {"framework": None}}))
PY
curl -sS -X POST "https://api.vercel.com/v13/deployments?skipAutoDetectionConfirmation=1" \
  -H "Authorization: Bearer ${VERCEL_TOKEN:-proxy-injected}" -H "Content-Type: application/json" \
  --data-binary @"$BODY" | python3 -c 'import json,sys; d=json.load(sys.stdin); print("deploy:", d.get("id"), d.get("readyState"), d.get("url"), d.get("error") or "")'
