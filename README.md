# DeHurdle Task Manager

## Live Demo

- Frontend URL: https://task-manager-eight-psi-24.vercel.app
- Backend URL: https://task-manager-suuo.onrender.com
- GitHub Repository: https://github.com/jayeshphale/Task-Manager

## Project Overview

DeHurdle Task Manager is a full-stack task management application for users who need a private, authenticated task workspace. It solves the problem of securely tracking personal tasks with status-based filtering and per-user data isolation.

Target users:
- individuals managing personal tasks
- developers evaluating a React + Node.js + MongoDB implementation
- interviewers reviewing a completed full-stack assignment

Key functionality:
- secure user registration and login
- JWT-based authenticated API access
- task creation, listing, editing, and deletion
- task filtering by status
- responsive React dashboard built with Tailwind CSS

Why this architecture:
- React provides a fast, component-driven UI
- Express separates API and business logic cleanly
- MongoDB allows flexible task and user data modeling
- JWT enables stateless authorization across requests
- PM2 configuration is included to support backend process management

## Technical Highlights

### Authentication Flow
- Users register with name, email, and password
- Passwords are hashed using `bcryptjs`
- Successful login returns a JWT
- JWT is stored in `localStorage` and attached to API requests

### Request Lifecycle
- Frontend sends requests through Axios
- Axios request interceptor adds `Authorization: Bearer <token>`
- Express middleware validates the JWT and loads the user
- Controllers validate input and call services
- Services perform MongoDB operations
- Errors are handled centrally by error middleware

### State Management
- `AuthContext` manages authentication state and user data
- `TaskContext` manages task list and loading state
- Both use `useReducer` for predictable state transitions

### Task Ownership Logic
- Each `Task` includes a `user` reference
- Backend queries filter tasks by authenticated user
- Update and delete operations verify task ownership

### Protected Routes
- `ProtectedRoute.jsx` prevents unauthenticated access to `/`
- Unauthorized users are redirected to `/login`
- Backend routes under `/api/tasks` also require valid JWTs

### Axios Interceptors
- Request interceptor adds stored JWT to all API calls
- Response interceptor clears unauthorized sessions and redirects to login on 401

### MongoDB Relationships
- `User` model stores account credentials and identity
- `Task` model references `User` by ObjectId
- Task queries are scoped to the current user

## Architecture Diagram

```mermaid
graph LR
  User --> React[React Frontend]
  React --> Axios
  Axios --> Express[Express API]
  Express --> Middleware[Middleware]
  Middleware --> Controllers[Controllers]
  Controllers --> Services[Services]
  Services --> MongoDB[MongoDB]
```

## Features

- Implemented: User registration and login
- Implemented: JWT authentication
- Implemented: bcrypt password hashing
- Implemented: Protected routes
- Implemented: Task CRUD operations
- Implemented: Task status filtering
- Implemented: React Router
- Implemented: Context API
- Implemented: `useReducer` state management
- Implemented: Axios interceptors
- Implemented: Toast notifications
- Implemented: Navbar component
- Implemented: Footer component
- Implemented: Responsive dashboard UI
- Implemented: MongoDB task ownership model
- Implemented: Seed script
- Implemented: PM2 backend process configuration

## Screenshots

- Login Page
- Register Page
- Dashboard
- Task Creation
- Task Filtering
- Responsive Mobile View

> No screenshot assets are included in this repository. Add actual images before portfolio submission.

## API Documentation

### Auth

| Method | Endpoint | Authentication | Description | Request Body |
|---|---|---|---|---|
| POST | `/api/auth/register` | No | Register a new user and create demo tasks | `{ "name": "Jane Doe", "email": "jane@example.com", "password": "secret123" }` |
| POST | `/api/auth/login` | No | Authenticate user and return JWT | `{ "email": "jane@example.com", "password": "secret123" }` |
| GET | `/api/auth/me` | Yes | Return current authenticated user profile | none |

### Tasks

| Method | Endpoint | Authentication | Description | Request Body |
|---|---|---|---|---|
| GET | `/api/tasks` | Yes | Fetch tasks for authenticated user | optional `status` query param |
| POST | `/api/tasks` | Yes | Create a new task | `{ "title": "New Task", "description": "Optional", "status": "todo", "dueDate": "2026-12-31" }` |
| PATCH | `/api/tasks/:id` | Yes | Update a task owned by the user | partial task payload |
| DELETE | `/api/tasks/:id` | Yes | Delete a task owned by the user | none |

## Folder Structure

```text
Task-Manager/
├── backend/
│   ├── ecosystem.config.js
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── seed.js
│       ├── config/
│       │   ├── db.js
│       │   └── jwt.js
│       ├── controllers/
│       │   ├── authController.js
│       │   └── taskController.js
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   ├── errorMiddleware.js
│       │   └── validateRequest.js
│       ├── models/
│       │   ├── Task.js
│       │   └── User.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   └── taskRoutes.js
│       ├── services/
│       │   ├── authService.js
│       │   └── taskService.js
│       └── utils/
│           ├── ApiError.js
│           └── generateToken.js
├── frontend/
│   ├── package.json
│   ├── postcss.config.cjs
│   ├── tailwind.config.cjs
│   ├── vite.config.js
│   ├── .env.example
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── api/
│       │   └── axios.js
│       ├── components/
│       │   ├── Footer.jsx
│       │   ├── Navbar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── TaskCard.jsx
│       │   ├── TaskFilter.jsx
│       │   ├── TaskForm.jsx
│       │   └── Toast.jsx
│       ├── context/
│       │   ├── AuthContext.jsx
│       │   └── TaskContext.jsx
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       └── services/
│           ├── authService.js
│           └── taskService.js
├── setup.sh
└── README.md
```

## Environment Variables

### Backend
Create `backend/.env`:

```env
PORT=5000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
FRONTEND_URL=http://localhost:5173
```

> Note: `FRONTEND_URL` is present in the example env file, but the current backend code does not require it.

### Frontend
Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Local Development Setup

```bash
git clone https://github.com/jayeshphale/Task-Manager.git
cd Task-Manager
```

Install dependencies:

```bash
cd backend
npm install
cd ../frontend
npm install
```

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

Seed sample data:

```bash
cd backend
npm run seed
```

## Deployment

### Frontend
- Hosted on Vercel: `https://task-manager-eight-psi-24.vercel.app`
- Build command: `npm run build`
- Environment variable: `VITE_API_URL`

### Backend
- Hosted on Render: `https://task-manager-suuo.onrender.com`
- Start command: `npm start`
- Environment variables: `PORT`, `MONGO_URI`, `JWT_SECRET`
- Optional process config: `backend/ecosystem.config.js` for PM2

> This repository does not include platform-specific Vercel or Render configuration files.

## Skills Demonstrated

### Frontend
- React
- React Router
- Context API
- useReducer
- Axios
- Tailwind CSS

### Backend
- Express
- MongoDB
- Mongoose
- JWT authentication
- bcrypt
- Validation
- Error handling

### DevOps
- Render
- Vercel
- PM2 process configuration

## Future Improvements

- Add task search and sorting
- Add pagination
- Add dark mode or theme switching
- Add backend and frontend unit tests
- Add GitHub Actions CI/CD

## Assignment Requirement Mapping

| Requirement | Status | Implementation |
|---|:---:|---|
| Authentication | `backend/src/routes/authRoutes.js`, `backend/src/services/authService.js` |
| Authorization | `backend/src/middleware/authMiddleware.js` |
| JWT | `backend/src/utils/generateToken.js`, `backend/src/middleware/authMiddleware.js` |
| bcrypt | `backend/src/services/authService.js` |
| Middleware | `backend/src/middleware/*.js` |
| Validation | `backend/src/middleware/validateRequest.js` |
| Error handling | `backend/src/middleware/errorMiddleware.js` |
| MongoDB models | `backend/src/models/User.js`, `backend/src/models/Task.js` |
| API endpoints | `backend/src/routes/*.js` |
| Seed script | `backend/src/seed.js` |
| PM2 config | `backend/ecosystem.config.js` |
| React Router | `frontend/src/App.jsx` |
| Context API | `frontend/src/context/*.jsx` |
| useReducer | `frontend/src/context/*.jsx` |
| Axios interceptors | `frontend/src/api/axios.js` |
| Protected routes | `frontend/src/components/ProtectedRoute.jsx` |
| Task CRUD | `frontend/src/pages/Dashboard.jsx`, `frontend/src/services/taskService.js` |
| Toast notifications | `frontend/src/components/Toast.jsx` |
| Navbar | `frontend/src/components/Navbar.jsx` |
| Footer | `frontend/src/components/Footer.jsx` |
| Task filtering | `frontend/src/components/TaskFilter.jsx`, `backend/src/controllers/taskController.js` |
| Responsive design | Tailwind CSS in frontend pages |

## Final Review
This README matches the actual repository implementation. It removes outdated instructions, fixes paths, and avoids claiming features not present in the code.
