# DeHurdle Task Manager

Production-ready MERN Task Manager application built for a technical assignment.

Features
- User registration and login (JWT)
- Create, read, update, delete tasks
- Task filtering by status
- Protected routes
- Tailwind CSS frontend (Vite + React)
- PM2 configuration for deployment

Run locally

1. Install dependencies

```bash
./setup.sh
```

2. Configure backend env at `backend/.env`

3. Run backend

```bash
cd dehurdle-task-manager/backend
npm run dev
```

4. Run frontend

```bash
cd dehurdle-task-manager/frontend
npm run dev

Seed demo data

```bash
cd dehurdle-task-manager/backend
npm run seed
```

PM2 (production)

```bash
pm2 start ecosystem.config.js
```
```

API Endpoints

- POST `/api/auth/register` — register
- POST `/api/auth/login` — login
- GET `/api/tasks` — list tasks (protected)
- POST `/api/tasks` — create task (protected)
- PATCH `/api/tasks/:id` — update task (protected)
- DELETE `/api/tasks/:id` — delete task (protected)

Deployment

- Use `ecosystem.config.js` with PM2 to run backend in production.

Git Workflow

- feature/auth
- feature/tasks-api
- feature/frontend-dashboard
- feature/deployment

Future Improvements
- Add profile endpoint, refresh tokens, role-based access control, tests, CI/CD.
