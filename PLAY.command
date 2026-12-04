#!/bin/bash
set -e
cd "$(dirname "$0")"
if [ ! -d "dist" ]; then
  echo "The production game hasn't been built yet."
  echo "Install Node.js/npm, then run: npm ci && npm run build"
  read -r -p "Press Return to close..."
  exit 1
fi
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' EXIT
sleep 1
open "http://127.0.0.1:4173"
wait "$server_pid"
