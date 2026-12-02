#!/usr/bin/env bash
set -euo pipefail

if command -v ovrt >/dev/null 2>&1; then
  exec ovrt sync "$@"
fi

# Older installs only have the deprecated ovmd command.
if command -v ovmd >/dev/null 2>&1; then
  exec ovmd sync "$@"
fi

cat >&2 <<'MSG'
Overtune (`ovrt`) is required for current rule syncing.

With ovrt installed, run:
  ovrt init
  ovrt sync
MSG

exit 127
