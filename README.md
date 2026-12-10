# SkillGap

Paste a job posting, see which skills you're missing, and get a week-by-week plan to close the gap.

**Live app:** https://skillgap-alpha.vercel.app

**Try it in one click:** press **"Try the demo, no sign-up"** on the login page. You get a private guest account
filled with example jobs, skill levels, a roadmap and a study streak.

![Dashboard: skill radar, match score and biggest gaps](docs/screenshots/dashboard.png)

## What it does

- **Analyze a job:** paste any posting. An Edge Function finds the skills it asks for and marks them in the text:
  orange for skills you have, dashed blue for gaps. You can move skills between *required* and *nice to have* before saving.
- **Dashboard:** a radar chart of your skills against the job, a match score, your biggest gaps with estimated hours,
  this week's tasks and a 12-week study heatmap.
- **Roadmap:** turns the gaps into a week-by-week plan with short tasks and links to free official docs.
  Ticking a task counts toward your streak.
- **My skills:** sliders to set your level in each skill. Changes save by themselves and update every match score.

| Posting X-ray | Roadmap | On a phone |
|---|---|---|
| ![Posting X-ray](docs/screenshots/posting-xray.png) | ![Roadmap](docs/screenshots/roadmap.png) | ![Dashboard on a phone](docs/screenshots/mobile.png) |

## How it is built

- **Frontend:** React 19, TypeScript (strict), Tailwind CSS v4, React Router 7, Vite. Pages load on demand.
- **Backend:** Supabase only, no own server:
  - PostgreSQL with **Row Level Security** on every table, so each user only sees their own rows
  - SQL view and functions for the gaps, the match score and the streak
  - an **Edge Function** (Deno) that reads job postings
  - **anonymous sign-in** plus a database trigger for the recruiter demo, and a weekly **pg_cron** job that deletes old guests
- **Quality:** Vitest and Testing Library (25 tests), oxlint, keyboard and screen-reader friendly (skip link, real tabs, labels).
- **Deploy:** Vercel; every push to `main` goes live.

Database design: [docs/DATABASE.md](docs/DATABASE.md). Build plan, step by step: [docs/ROADMAP.md](docs/ROADMAP.md).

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

- **Site URL:** the Vercel address (`http://localhost:5173` before you deploy)
- **Redirect URLs:** add `http://localhost:5173/**`, `http://localhost:5174/**` and `https://<your-app>.vercel.app/**`.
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

To fill your own (non-guest) account with the same sample data:

1. Sign up in the app and confirm your email.
2. Open `supabase/seed/demo_dashboard.sql`, replace `YOUR_EMAIL_HERE` with your email.
3. Paste it into the Supabase SQL editor and run it **once**. It adds 3 jobs, your skill levels, 12 weeks of study activity and, if you have no active roadmap yet, a demo roadmap.

## Project structure

```
src/
  auth/                Login state shared with the whole app (AuthProvider, useAuth)
  components/          One folder per area: analyze, dashboard, roadmap, skills, jobs, auth, layout
  hooks/               Data loading for each page (useDashboard, useRoadmap, ...)
  lib/
    supabase.ts        Supabase client
    auth.ts            Sign up, log in, demo login, sign out
    api.ts             All data functions the pages use
    match.ts           Match score and posting highlights
    roadmapTemplates.ts  Built-in week plans for each skill
    database.types.ts  TypeScript types for the database
  pages/               One file per page, loaded on demand
supabase/migrations/   Database schema (SQL)
supabase/seed/         Demo data for your own account
supabase/functions/    Edge Functions (analyze-job)
docs/                  Build plan, database docs, screenshots
```
