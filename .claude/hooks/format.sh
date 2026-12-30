#!/bin/bash
# PostToolUse (Edit|Write): format only the file that was just edited.
file=$(jq -r '.tool_input.file_path // empty')
cd "$CLAUDE_PROJECT_DIR" || exit 0
[[ "$file" == "$PWD"/* && -f "$file" ]] || exit 0
pnpm exec prettier --write --ignore-unknown "$file" >/dev/null 2>&1
exit 0
