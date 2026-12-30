#!/bin/bash
# Stop: if code changed, lint, types and tests must pass before Claude finishes.
input=$(cat)
[[ $(jq -r '.stop_hook_active // false' <<<"$input") == "true" ]] && exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 0
git status --porcelain -uall | grep -qE '\.(ts|tsx|css|json|mjs)"?$' || exit 0

for check in "lint" "exec tsc --noEmit" "test"; do
  if ! out=$(pnpm $check 2>&1); then
    { echo "pnpm $check failed. Fix it, or explain why you can't:"; tail -n 40 <<<"$out"; } >&2
    exit 2
  fi
done
exit 0
