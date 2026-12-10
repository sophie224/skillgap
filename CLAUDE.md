# SkillGap

Portfolio web app: paste a job posting, see which skills you are missing, get a week-by-week learning plan.
The build plan and status live in `docs/ROADMAP.md`. The database design lives in `docs/DATABASE.md`.

## How to work with me

- I am building this to learn. Work through `docs/ROADMAP.md` **one step at a time, in order**.
- After building a step, without waiting for me:
  1. Run `/code-review` on the step's changes and fix every finding.
  2. Run `/finish-step`: build, lint, update docs, commit as `Step N: short description` (see `git log`), push to `origin main`.
  3. Give me a short summary in simple English (English is not my first language): what was built, which files changed, how it works, and anything I must do myself.
  4. Start the next step with `/next-step`.
- Stop and ask me only when a step needs something only I can do (run SQL in Supabase, deploy a function, add a secret, sign in, approve a new library) or a real decision.

## Stack

- React 19, TypeScript (strict), Vite, Tailwind CSS v4, React Router v7
- Supabase is the only backend: Postgres, Auth, Row Level Security, Edge Functions. There is no Node server.
- Lint: oxlint. Tests: Vitest + Testing Library (jsdom), files named `*.test.ts(x)` next to the code.
- Deploy: Vercel (step 9).

## Commands

```bash
npm run dev      # start the app at http://localhost:5173
npm run build    # type check (tsc -b) and build: run this to check your work
npm run lint     # oxlint
npm test -- --run  # Vitest, once
```

Before saying a step is done, `npm run build`, `npm run lint` and `npm test -- --run` must pass.

## Code rules

- **No comments in code.** Write clear names instead.
- Pages never call `supabase` directly. All data access goes through functions in `src/lib/api.ts`, which use `unwrap` / `unwrapMaybe` for errors.
- Database types are in `src/lib/database.types.ts`. Keep them in sync with the SQL when the schema changes.
- Look: **"Night Shift"**, dark only. Use the Tailwind theme colors from `src/index.css`: `canvas` (page), `surface` (cards), `raised` (inputs, rows), `line`, `line-strong`, `fg` (text), `muted`, `danger`, `success`. Do not invent new hex colors in components.
- Color meaning is fixed everywhere: **`you` (orange) = the user's level / what they have**, **`need` (blue, often dashed) = what the job needs / a gap**. The main button is `bg-you text-canvas`.
- Fonts: `font-display` (Unbounded) for page titles and big headings, `font-sans` (Inter) for text, `font-mono` (JetBrains Mono) for every number, score and date label.
- Cards: `rounded-3xl border border-line bg-surface`. Navigation is a top bar, not a sidebar.
- One component per file, named exports (except `App`). Pages in `src/pages/`, shared parts in `src/components/`.
- Keep it simple: no new libraries unless I agree first.

## Design reference

The "SkillGap new look" canvas (Night Shift): https://claude.ai/artifact/2AjrmwZ3L1dgpgxNkzCMGL
It has the Dashboard (`project/Main.dc.html`) and Analyze a job / Posting X-ray (`project/Analyze.dc.html`) screens.
Read it with the artifacts tools (`list_files`, `read_file`) before building or changing a page, and match its layout and style.
The old "SkillGap Mockup" (green and lime, sidebar) is out of date: do not follow its colors or layout.

## Database

- Schema changes go in a **new** file in `supabase/migrations/` named `YYYYMMDDHHMMSS_short_name.sql`. Never edit a migration that has already been run.
- Every new table needs Row Level Security turned on and policies so users only see their own rows.
- The Supabase CLI is not installed. I run migrations by pasting the SQL into the Supabase SQL editor, so tell me when a migration needs to be run.
- After a schema change, update `docs/DATABASE.md` and `src/lib/database.types.ts`.

## Secrets

- `.env` holds `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. It is git-ignored; never commit it and never print its values.
- The publishable key is fine in the browser. The Supabase **secret** key must never be in frontend code or `.env`.
