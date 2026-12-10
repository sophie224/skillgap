# SkillGap

Paste a job posting, see which skills you're missing, and get a week-by-week
plan to close the gap.

**Status:** in development. See [docs/ROADMAP.md](docs/ROADMAP.md).

## Tech stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, React Router, Vite
- **Backend:** Supabase (PostgreSQL, Auth, Row Level Security, Edge Functions)
- **Deploy:** Vercel (planned)

## Run it locally

```bash
npm install
cp .env.example .env   # then add your Supabase URL and publishable key
npm run dev
```

In the Supabase dashboard, open **Authentication → URL Configuration**:

- **Site URL:** `http://localhost:5173` (later: the Vercel address)
- **Redirect URLs:** add `http://localhost:5173` and `http://localhost:5174`, and later the Vercel address.
  The confirmation email link only goes back to the app if its address is in this list.

## Project structure

```
src/
  auth/                Login state shared with the whole app (AuthProvider, useAuth)
  components/
    auth/              Login and sign up parts, route guards
    layout/            Top bar, account menu and page layout
  lib/
    supabase.ts        Supabase client
    auth.ts            Sign up, log in, sign out
    api.ts             All data functions the pages use
    database.types.ts  TypeScript types for the database
  pages/               One file per page
supabase/migrations/   Database schema (SQL)
docs/                  Build plan and database docs
```

Database design: [docs/DATABASE.md](docs/DATABASE.md)
