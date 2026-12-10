#!/bin/bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd -P)"
NODE="$(command -v node || true)"
if [ -z "$NODE" ]; then
  for app in /Applications/ChatGPT.app /Applications/Codex.app; do
    candidate="$app/Contents/Resources/cua_node/bin/node"
    if [ -x "$candidate" ]; then NODE="$candidate"; break; fi
  done
fi
[ -n "$NODE" ] || { printf 'Node 22+ or Codex bundled Node is required.
'; exit 1; }
export NODE
"$NODE" "$ROOT/tools/install-compatible-theme.mjs" --restore
printf "Done. Choose the theme in Dream Skin and click Apply.\n"
