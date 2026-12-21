# NMO Platform API

FastAPI · SQLAlchemy 2.0 · PostgreSQL · Alembic · JWT

Same modular layout as JSR-platform `JSR_Backend/`. Add bounded contexts under `app/modules/*`.

## Quick start (Docker)

```bash
cp .env.example .env
docker compose up --build
```

API: <http://localhost:8080/docs>

## Quick start (local)

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```