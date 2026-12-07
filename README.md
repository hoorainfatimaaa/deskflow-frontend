# DeskFlow Frontend

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, TanStack Query 5, zod and Socket.IO.
It uses the DeskFlow API from Assignment 3 (repo: `deskflow-backend`).

## Run it (4 commands)

Start the backend first, as described in the backend README (`docker compose up -d`, `npm run seed`, `npm run start:all`). Then:

```bash
git clone https://github.com/<your-username>/deskflow-frontend.git && cd deskflow-frontend
cp .env.example .env.local        # Windows: copy .env.example .env.local
npm install
npm run dev                       # http://localhost:3001
```

Demo accounts (password `Password123`): `admin@acme.com`, `agent1@acme.com`, `cust1@acme.com`
(and the same names at `@globex.com`).

## Environment variables

| Variable | Used by | Meaning |
|---|---|---|
| `BACKEND_URL` | server only | Base URL of the DeskFlow API |
| `NEXT_PUBLIC_SOCKET_URL` | browser | Socket.IO server for live updates |

## Scripts

| Command | Purpose |
|---|---|
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript |
| `npm test` | 16 Jest + React Testing Library tests |
| `npm run e2e` | Playwright tests (backend must be running and seeded) |
| `npm run build` | production build |

API contract tests (Newman) live in the backend repo: `npm run newman`.

## Rendering strategy per page

| Page | Strategy | Why |
|---|---|---|
| `/` | SSG | Marketing content that is the same for everyone |
| `/pricing` | ISR, 120 s | Plans change rarely, so we regenerate in the background |
| `/login`, `/register` | SSG shell, forms are client components | No server data is needed |
| `/dashboard` | SSR | Depends on the signed-in user and must be fresh |
| `/tickets` | Dynamic shell, data fetched client-side | Filters and live updates, session checked on the server |
| `/tickets/[id]` | SSR with a client island | First paint has real data, then optimistic updates |
| `/admin/users` | SSR | Role is checked on the server before any data is read |

## Deployment

- Frontend: Vercel (URL: _to be added_)
- Backend: _to be added_