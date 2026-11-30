#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

echo "Docker services"
docker compose up -d --wait

cleanup() {
  trap '' TERM INT
  echo -e "\nĐang dừng..."
  kill 0 2>/dev/null || true
  docker compose stop
}
trap cleanup EXIT

echo "Backend"
(cd "$ROOT/apps/api" && npm run dev 2>&1 | sed 's/^/[API] /') &

echo "Frontend"
(cd "$ROOT/apps/web" && npm run dev 2>&1 | sed 's/^/[WEB] /') &

echo "Anvil"
anvil --state "$ROOT/anvil-state.json"