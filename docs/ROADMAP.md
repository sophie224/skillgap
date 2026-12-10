# SkillGap build plan

We build one step at a time. After each step: review, commit, push.

| # | Step | What you get | Status |
|---|------|--------------|--------|
| 1 | **Project setup** | Vite + React + TypeScript + Tailwind v4, design colors, sidebar layout, routes, Supabase client | ✅ Done |
| 2 | **Database + data API** | Postgres tables, Row Level Security, views and functions, typed data functions in `src/lib/api.ts` | ✅ Done |
| 3 | **Supabase project + auth** | Project created and migration run. Sign up / log in pages, protected routes, sign out | ✅ Done |
| 3b | **New look: Night Shift** | Dark theme, top bar instead of sidebar, Unbounded / Inter / JetBrains Mono, orange = you, blue = job | ✅ Done |
| 4 | **Dashboard page** | Skill shape radar, match score, gaps biggest first, this week's tasks, saved jobs, streak, all from real data. Demo data in `supabase/seed/` | ✅ Done |
| 5 | **Analyze a job** | Paste a posting → a Supabase Edge Function finds the skills → Posting X-ray highlights them → save job + match score | ✅ Done (deploy `analyze-job` to use it) |
| 6 | **Roadmap page** | Week-by-week plan from the gaps using built-in task templates (`src/lib/roadmapTemplates.ts`), week tabs, tick tasks off | ✅ Done |
| 7 | **Skill detail + My skills** | Sliders to set your level (auto-save), demand across saved jobs, per-skill page with jobs and resources | ✅ Done |
| 8 | **Polish** | Jobs page, pages load on demand, skip link and page titles, 23 Vitest tests (`npm test`) | ✅ Done |
| 9 | Deploy | Frontend on Vercel, environment variables, Supabase auth URLs, README with screenshots | ✅ Done (https://skillgap-alpha.vercel.app), demo account for recruiters |
