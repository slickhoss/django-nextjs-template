.PHONY: up down

build:
	docker compose build

up:
	docker compose up --wait --detach

down:
	docker compose down --remove-orphans local

connect-frontend:
	docker compose exec frontend /bin/sh

connect-backend:
	docker compose exec backend /bin/sh

connect-db:
	docker compose exec db /bin/sh