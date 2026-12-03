#!/bin/sh
# PreToolUse hook for the academy's hooks practice.
#
# Claude Code sends the planned tool call as JSON on stdin. If the call happens in (or names) the
# practice folder and tries to delete its data/ folder, this script blocks it: exit code 2 stops
# the tool, and what we print to stderr goes back to Claude as the reason.
#
# Anywhere outside the practice folder it exits 0 at once, so it never gets in the way of real work.
# Any error also ends in exit 0 (fail open).

input=$(cat 2>/dev/null) || exit 0

case "$input" in
  *mekhor-academy-practice*) ;;
  *) exit 0 ;;
esac

# Only the planned command matters, not paths elsewhere in the payload.
command=$(printf '%s' "$input" | tr '\n' ' ' | sed -n 's/.*"command"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p')
[ -n "$command" ] || exit 0

if printf '%s' "$command" | grep -Eq '(rm[[:space:]]+(-[A-Za-z]+[[:space:]]+)*-[A-Za-z]*[rR]|Remove-Item|rmdir)' &&
   printf '%s' "$command" | grep -Eq '(^|[[:space:]/\\"'"'"'])data([/\\[:space:]"'"'"']|$)'; then
  echo "Blocked by the academy's PreToolUse hook: the practice data/ folder is protected. Clean up build/ only." >&2
  exit 2
fi

exit 0
