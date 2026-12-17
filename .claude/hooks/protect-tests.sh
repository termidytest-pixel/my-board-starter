#!/bin/bash
# PreToolUse hook: block Edit and Write on any file under tests/.
path=$(jq -r '.tool_input.file_path // empty')
case "$path" in
  tests/*|*/tests/*)
    echo "Blocked: files in tests/ are protected and must not be edited." >&2
    exit 2 ;;
esac
exit 0
