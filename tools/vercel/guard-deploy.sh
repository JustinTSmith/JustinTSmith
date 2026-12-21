#!/usr/bin/env bash
# PreToolUse(Bash) guard: Vercel deploys must go through tools/vercel/deploy.sh,
# which runs the orphan-word fix + lint first. Reads hook JSON on stdin.
cmd="$(python3 -c 'import json,sys; print(json.load(sys.stdin).get("tool_input",{}).get("command",""))' 2>/dev/null || true)"
[ -z "$cmd" ] && exit 0
case "$cmd" in *tools/vercel/deploy.sh*|*vercel-tools/deploy.sh*) exit 0;; esac
if printf '%s' "$cmd" | grep -Eq 'v13/deployments([?"'"'"' ]|$)|(^|[;&|(]|\s)(npx[[:space:]]+)?vercel([[:space:]]+(deploy|--prod)|[[:space:]]*($|[;&|)]))'; then
  cat <<'JSON'
{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"Standing rule: Vercel pages must pass the orphan-word lint (no line ending on 1-2 words). Deploy with: ~/.claude/vercel-tools/deploy.sh <index.html> <project> (or tools/vercel/deploy.sh in the JustinTSmith repo). It glues the last words of each block, lints at 320-1440px, and only deploys if clean. Reword any line it flags."}}
JSON
fi
exit 0
