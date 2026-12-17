# Helpdesk

THIS ENTIRE PROJECT IS VIBE CODED.. YOU'VE BEEN WARNED
hello world 2: the return of the electric boogaloo chair

Postman API Test was successful.

A support/helpdesk application with a React + Vite frontend, an Express API backend, and a Docker setup for one-command local development.

## Project Structure

```text
helpdesk/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── utils/
│   │   ├── config/
│   │   ├── server.js
│   │   └── app.js
│   ├── tests/
│   ├── .env
│   └── package.json
├── docker/
│   ├── Dockerfile.api
│   ├── Dockerfile.web
│   └── docker-compose.yml
├── README.md
└── .gitignore
```

Empty directories contain a `.gitkeep` file so they are tracked by git.

## Prerequisites

- Node.js 20+
- npm 10+
- Docker + Docker Compose (optional)

## Backend (Express API)

```bash
cd backend
npm install
npm run dev    # starts on http://localhost:4000
npm test       # run tests (node --test)
```

- `src/app.js` — Express app (middleware, routes)
- `src/server.js` — HTTP server bootstrap
- `GET /api/health` — health check endpoint

Environment variables live in `backend/.env` (see `backend/.env.example` for the documented set).

## Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev     # starts on http://localhost:5173
npm run build   # production build to dist/
```

- `src/components/` — reusable UI components
- `src/pages/` — page-level components
- `src/api/` — API client helpers
- `src/context/` — React context providers

## Docker

```bash
docker compose -f docker/docker-compose.yml up --build
```

| Service | Port | Description                 |
| ------- | ---- | --------------------------- |
| web     | 8080 | Built frontend (nginx)      |
| api     | 4000 | Express API                 |
| db      | 27017 | MongoDB (persistent)        |

## Notes

- The Vite dev server proxies `/api` requests to `http://localhost:4000`.
- `backend/.env` is git-ignored; copy `backend/.env.example` when starting fresh.
