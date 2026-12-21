# Vercel page tooling

Standing rule: no published page may end a line on 1 or 2 words.

- `deploy.sh <index.html> <project>`: the only allowed way to deploy. Runs the fixer, lints at 320 to 1440px, deploys only if clean.
- `orphan-fix.js <file>`: glues the last 3 words of each text block with non-breaking spaces, keeps trailing tag badges with their words, adds `text-wrap: balance/pretty`. Idempotent. Visible text is unchanged.
- `orphan-lint.js <file> [--widths 375,768,1280]`: renders in Chromium and flags any block whose last line has 1 or 2 words, plus horizontal overflow. Exit 1 on findings.
- `guard-deploy.sh`: PreToolUse hook (wired in `.claude/settings.json`) that denies direct Vercel deploys (`/v13/deployments` POST, `vercel deploy`, `vercel --prod`) unless the command runs `deploy.sh`.

If the lint still flags a line after the fixer, reword it. Usually a very long word in a narrow table cell.

## Every session in the cloud environment

The environment setup script copies these files to `~/.claude/vercel-tools/` and adds `guard-deploy.sh` as a user-level PreToolUse hook, so the rule holds in every session on that environment, whatever the working repo.
