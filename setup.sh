#!/usr/bin/env bash
set -e
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
echo "Installing backend dependencies..."
cd "$ROOT_DIR/dehurdle-task-manager/backend"
npm install

echo "Installing frontend dependencies..."
cd "$ROOT_DIR/dehurdle-task-manager/frontend"
npm install

if [ ! -f "$ROOT_DIR/dehurdle-task-manager/backend/.env" ]; then
  cp "$ROOT_DIR/dehurdle-task-manager/backend/.env.example" "$ROOT_DIR/dehurdle-task-manager/backend/.env"
  echo "Copied .env.example to backend/.env"
fi

echo "Application Ready"
echo "Run backend: cd dehurdle-task-manager/backend && npm run dev"
echo "Run frontend: cd dehurdle-task-manager/frontend && npm run dev"

if [ "$1" == "--seed" ]; then
  echo "Seeding sample data..."
  # optional: seed script could be added
fi
