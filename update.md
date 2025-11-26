# Update Guide (SSH)

This repository ships with a helper script for updating the production server over SSH.

## Prereqs
- Git, Python 3.9+, Node (14/16+), npm, and systemd available on the VM
- Virtualenv at `/home/mbb3/cfay-sxf-challenges/.venv`
- App code at `/home/mbb3/cfay-sxf-challenges/main`
- Gunicorn managed by systemd (`gunicorn.service`)

## One-command update (from your local machine)
```bash
ssh <user>@<vm-host> "bash /home/mbb3/cfay-sxf-challenges/main/scripts/update.sh"
```

## What the script does
- Activates the existing virtualenv
- Pulls latest Git changes (`git pull --ff-only`)
- Installs backend deps (`pip install -r requirements.txt`)
- Applies Django migrations
- Collects static assets
- Optionally rebuilds the frontend (`npm install && npm run build`) when `BUILD_FRONTEND=1` (default)
- Restarts `gunicorn` via systemd

## Skipping frontend rebuilds
```bash
ssh <user>@<vm-host> "BUILD_FRONTEND=0 bash /home/mbb3/cfay-sxf-challenges/main/scripts/update.sh"
```

## Notes
- Keep your `.env` on the server; the script does not touch secrets.
- If `git pull --ff-only` fails (diverged history), resolve manually before re-running.
- Ensure Nginx/Apache points to `/run/gunicorn.sock` as configured.
