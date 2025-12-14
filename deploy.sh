#!/usr/bin/env bash
set -euo pipefail

# Simple deployment helper for building a new deployment.zip
# Usage: ./deploy.sh

ROOT_DIR=$(cd "$(dirname "$0")" && pwd)
OUT_ZIP="$ROOT_DIR/deployment.zip"

echo "[deploy] Cleaning previous zip..."
rm -f "$OUT_ZIP"

echo "[deploy] Installing deps and building frontend..."
if command -v pnpm >/dev/null 2>&1; then
  pnpm install
  pnpm build
else
  npm install
  npm run build
fi

echo "[deploy] Installing backend deps..."
pushd "$ROOT_DIR/backend" >/dev/null
npm install --no-audit --no-fund
popd >/dev/null

echo "[deploy] Creating zip..."
zip -r9 "$OUT_ZIP" \
  .next \
  node_modules \
  backend \
  public \
  locales \
  lib \
  components \
  app \
  ecosystem.config.js \
  next.config.mjs \
  package.json \
  pnpm-lock.yaml \
  package-lock.json \
  server-setup.sh \
  .env.production.example \
  env.production.example \
  .env.deployment.README \
  -x "**/.git/**" -x "**/.next/cache/**" -x "**/logs/**"

echo "[deploy] Done: $OUT_ZIP"


