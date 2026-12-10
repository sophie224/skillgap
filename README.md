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

## Demo data

Until you can analyze jobs in the app, you can fill your own account with sample data to see the dashboard:

1. Sign up in the app and confirm your email.
2. Open `supabase/seed/demo_dashboard.sql`, replace `YOUR_EMAIL_HERE` with your email.
3. Paste it into the Supabase SQL editor and run it **once**. It adds 3 jobs, your skill levels, 12 weeks of study activity and, if you have no active roadmap yet, a demo roadmap.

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
supabase/seed/         Demo data for trying the app
docs/                  Build plan and database docs
```

Database design: [docs/DATABASE.md](docs/DATABASE.md)
