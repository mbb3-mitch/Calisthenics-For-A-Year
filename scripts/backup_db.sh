#!/usr/bin/env bash
set -euo pipefail

# Configuration (adjust paths if your deployment differs)
PROJECT_ROOT="/home/mbb3/cfay/cfay"
ENV_FILE="$PROJECT_ROOT/cfay/.env"
BACKUP_DIR="/home/mbb3/cfay/backups"
DATE_SUFFIX="$(date +%Y%m%d-%H%M%S)"
BACKUP_FILE="$BACKUP_DIR/db-backup-$DATE_SUFFIX.sql.gz"

echo "==> Loading environment from $ENV_FILE"
if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck source=/dev/null
  source "$ENV_FILE"
  set +a
else
  echo "ERROR: Env file not found at $ENV_FILE" >&2
  exit 1
fi

if [ -z "${DATABASE_URL:-}" ]; then
  echo "ERROR: DATABASE_URL is not set after sourcing $ENV_FILE" >&2
  exit 1
fi

echo "==> Ensuring backup directory exists: $BACKUP_DIR"
mkdir -p "$BACKUP_DIR"

echo "==> Creating PostgreSQL backup to $BACKUP_FILE"
pg_dump "$DATABASE_URL" | gzip > "$BACKUP_FILE"

echo "==> Backup complete: $BACKUP_FILE"
echo "You can copy this file locally via: scp <user>@calisthenicsforayear.com:\"$BACKUP_FILE\" ."
