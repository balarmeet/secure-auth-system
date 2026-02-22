# secure-auth-system

A minimal Next.js + NextAuth + Prisma example demonstrating credentials-based authentication with a local SQLite database. Useful as a small portfolio project to showcase full-stack auth flows.

## Features

- Next.js (App Router)
- next-auth Credentials provider (JWT sessions)
- Prisma ORM with SQLite (local `dev.db`)
- Simple register/login pages and protected dashboard
- Toast notifications via `react-hot-toast`

## Requirements

- Node.js 18+ (Node 20 used in development)
- npm

## Environment

Create a `.env` file in the project root with these variables (example):

```
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="a-strong-random-secret"
NEXTAUTH_URL="http://localhost:3000"
```

Adjust `DATABASE_URL` if you plan to use Postgres or another provider.

## Setup (local)

1. Install dependencies

```bash
npm install
```

2. Generate Prisma client and push schema to the local database

```bash
npx prisma generate
npx prisma db push
```

This will create `dev.db` (SQLite) and generate the Prisma client.

3. Run the dev server

```bash
npm run dev
```

Open http://localhost:3000 — register a new user (via `/register`), then sign in via `/login`.

## Build for production

```bash
npm run build
npm run start
```

## Notes and troubleshooting

- Prisma: This project pins `prisma` and `@prisma/client` to v6.18.0. If you change Prisma versions, re-run `npx prisma generate`.
- If you switch to Postgres, update `DATABASE_URL` and run migrations or `prisma db push` as appropriate.
- `dev.db` is not tracked by git (recommended). If you accidentally commit it, remove it and add it to `.gitignore`.

## How to test auth flows

- Register: `POST /api/register` with JSON `{ "email": "me@example.com", "password": "secret" }` (the site has a form at `/register`).
- Login: Use the login page or `next-auth` signIn with provider `credentials`.
- Protected pages: `/dashboard` demonstrates a protected view.

## Suggestions for polishing for job applications

- Add a short `README` demo GIF or screenshots.
- Add GitHub Actions to run `npm ci`, `npx tsc --noEmit`, and `npm run build` on push/PR.
- Add unit / integration tests for API routes.
- Add code comments where business logic lives (`src/app/api/*`).

---

If you want, I can also add a basic GitHub Actions CI workflow and a short demo screenshot to this README. Let me know which you'd prefer next.