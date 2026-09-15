#!/bin/sh
set -e

echo "Waiting for database..."
python manage.py migrate --noinput

echo "Seeding initial content (no-op if already present)..."
python manage.py seed_content || true

echo "Ensuring admin account exists..."
python manage.py createsuperuser --noinput || true

echo "Starting Django dev server..."
exec python manage.py runserver 0.0.0.0:8000
