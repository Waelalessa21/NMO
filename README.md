# NMO Platform

Multi-tenant booking and organization management — same architecture as
[JSR-platform](../JSR-platform).

| Package | Stack | Role |
| ------- | ----- | ---- |
| **NMO/** | React · Vite · TypeScript · MUI | SPA: marketing, auth, org dashboard (`/home`), platform admin (`/admin`), public booking sites (`/:slug`) |
| **NMO_Backend/** | FastAPI · PostgreSQL · Alembic | API: modular `app/modules/*`, JWT auth, RBAC, public booking endpoints, static uploads |

## Frontend (`NMO/`)

- **Routing** — `src/app/router/routes.tsx`: marketing (`/`), auth (`/login`, `/register`), org dashboard (`/home/*`), platform admin (`/admin/*`), public org sites (`/:slug/*`).
- **API** — `src/api/*` + `httpClient.ts`; base URL from `VITE_API_URL`.
- **State** — Zustand (`src/store/`), persisted session in `authStore`.
- **i18n** — English / Arabic (`src/i18n/`, default `ar`, RTL via MUI theme).

```bash
cd NMO
cp .env.example .env
npm install
npm run dev
```

## Backend (`NMO_Backend/`)

- **Layout** — `app/core/` (config, DB, JWT, permissions), `app/shared/`, `app/modules/<domain>/` (models → schemas → service → routes).
- **API** — authenticated routes under `/api/v1`; public booking under `/api/v1/public/{organization_slug}`.
- **Migrations** — Alembic; models aggregated in `app/models.py`.

```bash
cd NMO_Backend
cp .env.example .env
docker compose up --build
# or: python -m venv .venv && pip install -r requirements.txt && alembic upgrade head && uvicorn app.main:app --reload
```

API docs: <http://localhost:8080/docs>

## Reference

Full feature implementation lives in `JSR-platform/JSR` and `JSR-platform/JSR_Backend`. Copy modules and pages from there as you build out NMO.# NMO
