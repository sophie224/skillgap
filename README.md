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

## Project structure

```
src/
  components/layout/   Sidebar and page layout
  lib/
    supabase.ts        Supabase client
    api.ts             All data functions the pages use
    database.types.ts  TypeScript types for the database
  pages/               One file per page
supabase/migrations/   Database schema (SQL)
docs/                  Build plan and database docs
```

Database design: [docs/DATABASE.md](docs/DATABASE.md)
