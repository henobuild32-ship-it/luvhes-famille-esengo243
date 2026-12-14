#!/usr/bin/env bash
# ZCode Sites start.sh — Next.js standalone (ONGD LUVHES FAMILLE ESENGO)
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

export NODE_ENV=production
export PORT="${PORT:-3000}"
# Different frameworks read different variables for the bind address; set all of them.
export HOST=0.0.0.0 HOSTNAME=0.0.0.0
# The instance has 1 GB; leave headroom for non-heap memory.
export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=768}"
# Writable but temporary storage (lost when the instance is recycled).
export DATA_DIR="${DATA_DIR:-$PWD/data}"
mkdir -p "$DATA_DIR" "$DATA_DIR/uploads"

# Base de données SQLite : copiée du paquet vers DATA_DIR au premier démarrage.
if [ ! -s "$DATA_DIR/luvhes.db" ]; then
  cp seed/luvhes.db "$DATA_DIR/luvhes.db"
fi
export DATABASE_URL="file:$DATA_DIR/luvhes.db"

# Secret de session : généré au premier démarrage, conservé dans DATA_DIR.
if [ ! -s "$DATA_DIR/session.secret" ]; then
  node -e "process.stdout.write(require('crypto').randomBytes(32).toString('hex'))" > "$DATA_DIR/session.secret"
fi
export SESSION_SECRET="$(cat "$DATA_DIR/session.secret")"

exec node server.js
