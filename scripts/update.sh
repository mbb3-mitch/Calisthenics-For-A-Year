#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="/home/mbb3/cfay-sxf-challenges/main"
VENV_PATH="/home/mbb3/cfay-sxf-challenges/.venv"
FRONTEND_DIR="$PROJECT_ROOT/frontend"
BUILD_FRONTEND="${BUILD_FRONTEND:-1}"

echo "==> Changing to project directory: $PROJECT_ROOT"
cd "$PROJECT_ROOT"

echo "==> Activating virtualenv: $VENV_PATH"
source "$VENV_PATH/bin/activate"

echo "==> Pulling latest code"
git pull --ff-only

echo "==> Installing backend dependencies"
pip install -r "$PROJECT_ROOT/requirements.txt"

echo "==> Running migrations"
python manage.py migrate

echo "==> Collecting static assets"
python manage.py collectstatic --noinput

if [ "$BUILD_FRONTEND" -eq 1 ] && [ -d "$FRONTEND_DIR" ]; then
  echo "==> Building frontend"
  cd "$FRONTEND_DIR"
  npm install
  npm run build
  cd "$PROJECT_ROOT"
else
  echo "==> Skipping frontend build (BUILD_FRONTEND=$BUILD_FRONTEND)"
fi

echo "==> Restarting gunicorn"
sudo systemctl restart gunicorn

echo "==> Update complete"
