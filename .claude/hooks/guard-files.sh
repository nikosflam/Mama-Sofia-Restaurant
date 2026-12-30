#!/bin/bash
# PreToolUse (Edit|Write): .env files are off limits; new test and doc files ask first.
input=$(cat)
file=$(jq -r '.tool_input.file_path // empty' <<<"$input")
name=$(basename "$file")

if [[ "$name" == .env* ]]; then
  echo "Blocked: $name holds secrets. Tell Nikos what to change instead." >&2
  exit 2
fi

if [[ ! -e "$file" && "$file" != */docs/specs/* && ( "$name" == *.test.ts || "$name" == *.test.tsx || "$name" == *.md ) ]]; then
  jq -n --arg n "$name" '{hookSpecificOutput: {
    hookEventName: "PreToolUse", permissionDecision: "ask",
    permissionDecisionReason: ("New file " + $n + ": is it really needed?")}}'
fi
exit 0
