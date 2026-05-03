# Full stack starter (Docker Compose)

This repository is a **minimal starting point** for a full stack web application that runs a  **PostgreSQL** database, a **Django** API on the backend, and a **Next.js** app on the frontend with **shadcn/ui** styling primitives in place. Everything runs within **Docker Compose**.

Use it as a template: extend the Django app under `backend/`, the Next.js app under `frontend/`, and adjust services in `docker-compose.yml` as your product grows.


## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) with Compose v2 (`docker compose`)

## Setup

1. **Compose / database** — from the repo root:

   ```bash
   cp .env.example .env
   ```

   Set `POSTGRES_*` values used by the `db` service.

2. **Backend** — align DB settings with the root `.env`, then:

   ```bash
   cp backend/.env.example backend/.env
   ```

3. **Frontend** — point the browser at the API and (for server components) the backend hostname:

   ```bash
   cp frontend/.env.example frontend/.env
   ```

   Use `NEXT_PUBLIC_API_URL=http://localhost:8000` when you run the stack on the host. For server-side code inside Compose (for example the `/health` page), set `BACKEND_URL=http://backend:8000` so Next can reach the `backend` service by name.

## Run the stack

From the repo root:

```bash
make up
```

This runs `docker compose up` with wait/detach flags defined in the `Makefile`. To stop the stack:

```bash
make down
```

## shadcn components

Add components from inside the running frontend container:

```bash
docker compose exec frontend npx shadcn@latest add <component-name>
```

## Notes

- Django runs `migrate` before Gunicorn starts (`backend/entrypoint.sh`).
- Frontend `node_modules` and `.next` use Compose volumes so bind mounts from the host do not break Linux dev caches.
