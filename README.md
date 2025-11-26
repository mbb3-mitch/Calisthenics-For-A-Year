# Calisthenics For A Year

Full-stack app to explore calisthenics progressions, catalog skills, and manage authenticated users.
Built to centralize scattered variations and training notes, while gaining hands-on experience with Django/DRF, React hooks, and Redux.
Live production: https://calisthenicsforayear.com/ (content updates are admin-only).

## Features
- Token-based auth (Knox) with register/login endpoints and profile images
- Skill catalog with metadata (difficulty, category, muscles used, related injuries, videos)
- React progression explorer and embedded media for each movement
- API-first design so skills can be consumed by other clients
- Static React build served by Django for a unified deploy

## Tech Stack
- Django 3, Django REST Framework, django-rest-knox, django-environ, Pillow
- PostgreSQL via `DATABASE_URL` (configure in `.env`)
- React 16 with Redux, Reactstrap, node-sass, Create React App toolchain

## Local Development
- Prereqs: Python 3.9+, Node 14/16+, PostgreSQL.
- Backend setup (from repo root):
  - `python -m venv .venv && source .venv/bin/activate` (optional but recommended)
  - `pip install -r requirements.txt`
  - Create `cfay/.env` with `SECRET_KEY=...`, `DEBUG=True`, `DATABASE_URL=postgres://...`
  - `cd cfay && python manage.py migrate`
- Frontend setup:
  - `cd cfay/frontend && npm install`
- Run dev servers:
  - API: `cd cfay && python manage.py runserver` (http://localhost:8000)
  - Frontend: `cd cfay/frontend && npm start` (proxies API to 8000)
- Production build (from `cfay/frontend`): `npm run build`

## Deployment (Ubuntu + Gunicorn)
- Create a virtualenv on the server (e.g., `/home/mbb3/cfay-sxf-challenges/.venv`) and `pip install -r requirements.txt`.
- Example systemd unit (`/etc/systemd/system/gunicorn.service`):
  ```
  [Unit]
  Description=gunicorn daemon
  Requires=gunicorn.socket
  After=network.target

  [Service]
  User=mbb3
  Group=www-data
  WorkingDirectory=/home/mbb3/cfay-sxf-challenges/main
  ExecStart=/home/mbb3/cfay-sxf-challenges/.venv/bin/gunicorn \
            --access-logfile /var/log/gunicorn/access.log \
            --error-logfile /var/log/gunicorn/error.log \
            --workers 3 \
            --bind unix:/run/gunicorn.sock \
            main.wsgi:application

  [Install]
  WantedBy=multi-user.target
  ```
- Pair with a matching `gunicorn.socket`, then `sudo systemctl daemon-reload`, `sudo systemctl enable --now gunicorn.socket gunicorn.service`, and point Nginx/Apache at `/run/gunicorn.sock`.

## Architecture / Notes
- Django project lives in `cfay/` with apps: `profiles` (auth/profile) and `skills` (skill CRUD).
- REST endpoints registered via DRF routers; Knox provides token auth middleware.
- React app in `cfay/frontend`; built assets output to `cfay/frontend/build` and served by Django templates/static settings.
- CORS allows `http://localhost:3000` for local React dev; adjust in settings if needed.

## Roadmap
- Harden auth (password reset, email verification) and add rate limiting
- Add skill progression tracking per user and history logging
- Expand API validation/tests for profiles and skills
- Continuous integration for linting, tests, and build checks
- Optional seeding/fixtures for common skills and demo users

## Screenshots
<div>
  <img src="assets/screenshots/login.png" alt="Login" width="420" />
  <img src="assets/screenshots/skill-detail.png" alt="Skill Detail" width="420" />
</div>
<div>
  <img src="assets/screenshots/calisthenics-tree-1.png" alt="Progression Tree 1" width="420" />
  <img src="assets/screenshots/calisthenics-tree-HPull.png" alt="Progression Tree 2" width="420" />
</div>
