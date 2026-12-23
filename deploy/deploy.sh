#!/usr/bin/env bash
# Build the static site and copy it to the server.
# Usage: ./deploy/deploy.sh   (override with DEPLOY_HOST / DEPLOY_PATH)
set -euo pipefail

DEPLOY_HOST="${DEPLOY_HOST:-root@2.29.18.180}"
DEPLOY_PATH="${DEPLOY_PATH:-/opt/edge/data/www/niconyberg.com}"

cd "$(dirname "$0")/.."
npm install --no-audit --no-fund
npm run build

# --delete removes files on the server that no longer exist in out/.
rsync -az --delete out/ "$DEPLOY_HOST:$DEPLOY_PATH/"
echo "Deployed to $DEPLOY_HOST:$DEPLOY_PATH"
