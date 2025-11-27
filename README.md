# School Violation Frontend

Next.js 15 (App Router) + Bun application for the School Violation platform. It contains:

- Public landing page with school regulations (`/`)
- Public violation report form + status tracking (`/report`, `/report/status`)
- Admin portal (login + dashboard + report management) under `/admin/*`

## Tech Stack

- [Next.js 15 (App Router)](https://nextjs.org/)
- [React 19](https://react.dev/)
- [Bun](https://bun.sh/) runtime & package manager
- [Tailwind CSS](https://tailwindcss.com/) via CSS variables
- Zustand + React Query for state/data fetching

## Getting Started

### 1. Install dependencies

```bash
bun install
```

### 2. Environment variables

Create `.env` (copy from `.env.example` if available) and configure at least:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

The frontend proxies API calls through `src/lib/http.ts` so adjust the base URL if the backend runs elsewhere.

### 3. Development server

```bash
bun run dev
```

Visit `http://localhost:3000` for the public site and `http://localhost:3000/admin/*` for admin pages (requires login).

### 4. Build & preview

```bash
bun run build
bun run start
```

## Useful Commands

| Command            | Description                         |
| ------------------ | ----------------------------------- |
| `bun run dev`      | Start Next dev server               |
| `bun run build`    | Production build                    |
| `bun run start`    | Serve production build              |
| `bun run lint`     | Run ESLint                          |
| `bun run lint:fix` | ESLint with `--fix`                 |
| `bun run prettier` | Format code with Prettier           |

## Project Structure (selected)

```
src/
├── app/                     # App Router routes (public + admin)
├── components/              # Shared UI primitives & commons
├── lib/                     # Hooks, API clients, stores
└── ...                      # Assets, styles, configs
```

## Deploy Notes

- `bun run build` outputs a `standalone` Next.js app (see `next.config.mjs`).
- Ensure backend API URL is reachable by the frontend.
- Static assets (e.g., uploads) should be served via backend `/uploads`.

## Authentication

- Public pages require no auth.
- Admin routes rely on JWT stored via Zustand (`useAuthStore`).
- Login page calls `/admin/auth/login` from the backend; ensure CORS allows the frontend origin.

## Reporting Issues

Open a ticket with details (route, reproduction steps, expected vs actual). Include environment (local/prod) and relevant screenshots/logs whenever possible.

---

Maintained with ❤️ by the School Violation team.
