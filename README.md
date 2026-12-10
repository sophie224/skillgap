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

Run the tests:

```bash
npm test -- --run
```

In the Supabase dashboard, open **Authentication → URL Configuration**:

- **Site URL:** `http://localhost:5173` (later: the Vercel address)
- **Redirect URLs:** add `http://localhost:5173` and `http://localhost:5174`, and later the Vercel address.
  The confirmation email link only goes back to the app if its address is in this list.

## Edge Function: analyze-job

`supabase/functions/analyze-job/index.ts` reads a job posting and finds the skills it asks for
(by name and common other names, for example "Jest" → Testing). The Analyze page calls it.

Deploy it once, and again after every change to the file. Either:

- **Dashboard:** Supabase → Edge Functions → Deploy a new function → Via editor. Name it `analyze-job`,
  paste the file and deploy. Then in its **Settings**, turn **Verify JWT with legacy secret** off and save: the project signs logins with its new JWT key, and the function checks the user itself.
- **CLI:** `brew install supabase/tap/supabase`, `supabase login`, then
  `supabase functions deploy analyze-job --no-verify-jwt --project-ref <your-project-ref>`.

## Deploy on Vercel

1. On vercel.com, import the GitHub repository. Vercel reads `vercel.json` (Vite, `npm run build`, output `dist`).
2. Add the environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (same values as `.env`).
3. Deploy. Then in Supabase, **Authentication → URL Configuration**, set the Vercel address as the Site URL and add `https://<your-app>.vercel.app/**` to the Redirect URLs.

`vercel.json` sends every path to `index.html`, so reloading a page like `/roadmap` works.

## Demo account for recruiters

The login page has **Try the demo, no sign-up**. It signs the visitor in as a private guest (Supabase anonymous sign-in), and a database trigger fills that guest account with example skills, 3 jobs, a roadmap and a study streak. Every visitor gets their own copy, so nobody can break the demo for the next person.

Setup, once: run `supabase/migrations/20261210120000_demo_data.sql` and `20261210130000_demo_cleanup.sql` in the SQL editor, then turn on **Authentication → Sign In / Providers → Allow anonymous sign-ins**.

Guest accounts older than 7 days are deleted every Monday at 03:00 UTC by a pg_cron job (`delete-old-demo-users`).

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
supabase/functions/    Edge Functions (analyze-job)
docs/                  Build plan and database docs
```

Database design: [docs/DATABASE.md](docs/DATABASE.md)
