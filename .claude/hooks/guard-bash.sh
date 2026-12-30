#!/bin/bash
# PreToolUse (Bash): push always asks; no force-push, no new dependency without asking.
cmd=$(jq -r '.tool_input.command // empty')

decide() {
  jq -n --arg d "$1" --arg r "$2" '{hookSpecificOutput: {
    hookEventName: "PreToolUse", permissionDecision: $d, permissionDecisionReason: $r}}'
  exit 0
}

# "git push" itself, not "git stash push" or a commit message that says push
push='(^|[^[:alnum:]_])git([[:space:]]+-[^[:space:]]+([[:space:]]+[^-[:space:]]+)?)*[[:space:]]+push([^[:alnum:]_-]|$)'
# "add <pkg>", or "install <pkg>" (a bare install is fine)
dep='(^|[^[:alnum:]_])(pnpm|npm|yarn)[[:space:]]+(add[[:space:]]|(i|install)([[:space:]]+-[^[:space:]]+)*[[:space:]]+[^-[:space:]|&;>])'

if grep -qE "$push(.*[[:space:]])?(--force|-f)([[:space:]]|\$)" <<<"$cmd"; then
  decide deny "Plain force-push is blocked. Nikos can run --force-with-lease himself."
fi
grep -qE "$push" <<<"$cmd" && decide ask "Pushing needs Nikos's approval."
grep -qE "$dep" <<<"$cmd" && decide ask "This adds a dependency. Approve it?"
exit 0
