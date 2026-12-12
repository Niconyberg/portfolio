#!/usr/bin/env bash
# Build the static site and copy it to the server.
# Usage: DEPLOY_HOST=user@server ./deploy/deploy.sh
set -euo pipefail

: "${DEPLOY_HOST:?Set DEPLOY_HOST, e.g. DEPLOY_HOST=deploy@203.0.113.10}"
DEPLOY_PATH="${DEPLOY_PATH:-/var/www/niconyberg.com}"

cd "$(dirname "$0")/.."
npm install --no-audit --no-fund
npm run build

# --delete removes files on the server that no longer exist in out/.
rsync -az --delete out/ "$DEPLOY_HOST:$DEPLOY_PATH/"
echo "Deployed to $DEPLOY_HOST:$DEPLOY_PATH"
