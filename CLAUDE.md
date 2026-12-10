# SkillGap

Portfolio web app: paste a job posting, see which skills you are missing, get a week-by-week learning plan.
The build plan and status live in `docs/ROADMAP.md`. The database design lives in `docs/DATABASE.md`.

## How to work with me

- I am building this to learn. Work **one step at a time** from `docs/ROADMAP.md`.
- After each step: explain what you did and how, in simple English (English is not my first language), then **stop and wait** until I say "continue".
- Do not start the next roadmap step on your own.
- Do not commit or push until I say so. When I do, use the message format `Step N: short description` (see `git log`).

## Stack

- React 19, TypeScript (strict), Vite, Tailwind CSS v4, React Router v7
- Supabase is the only backend: Postgres, Auth, Row Level Security, Edge Functions. There is no Node server.
- Lint: oxlint. Tests: Vitest (added in step 8).
- Deploy: Vercel (step 9).

## Commands

```bash
npm run dev      # start the app at http://localhost:5173
npm run build    # type check (tsc -b) and build: run this to check your work
npm run lint     # oxlint
```

Before saying a step is done, `npm run build` and `npm run lint` must pass.

## Code rules

- **No comments in code.** Write clear names instead.
- Pages never call `supabase` directly. All data access goes through functions in `src/lib/api.ts`, which use `unwrap` / `unwrapMaybe` for errors.
- Database types are in `src/lib/database.types.ts`. Keep them in sync with the SQL when the schema changes.
- Use the Tailwind theme colors from `src/index.css` (`ink`, `ink-soft`, `muted`, `canvas`, `lime`, `have`, `learning`, `gap`). Do not invent new hex colors in components.
- Font is Manrope. Rounded cards (`rounded-2xl`), soft look, like the mockup.
- One component per file, named exports (except `App`). Pages in `src/pages/`, shared parts in `src/components/`.
- Keep it simple: no new libraries unless I agree first.

## Design reference

The "SkillGap Mockup" artifact (desktop web version): https://claude.ai/artifact/S5AtduLJMmQWE5pcFnFvfQ
Read it with the artifacts tools before building or changing a page, and match its layout.

## Database

- Schema changes go in a **new** file in `supabase/migrations/` named `YYYYMMDDHHMMSS_short_name.sql`. Never edit a migration that has already been run.
- Every new table needs Row Level Security turned on and policies so users only see their own rows.
- The Supabase CLI is not installed. I run migrations by pasting the SQL into the Supabase SQL editor, so tell me when a migration needs to be run.
- After a schema change, update `docs/DATABASE.md` and `src/lib/database.types.ts`.

## Secrets

- `.env` holds `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. It is git-ignored; never commit it and never print its values.
- The publishable key is fine in the browser. The Supabase **secret** key must never be in frontend code or `.env`.
