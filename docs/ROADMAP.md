# SkillGap build plan

We build one step at a time. After each step: review, commit, push.

| # | Step | What you get | Status |
|---|------|--------------|--------|
| 1 | **Project setup** | Vite + React + TypeScript + Tailwind v4, design colors, sidebar layout, routes, Supabase client | ✅ Done |
| 2 | **Database + data API** | Postgres tables, Row Level Security, views and functions, typed data functions in `src/lib/api.ts` | ✅ Done |
| 3 | Supabase project + auth | ✅ Project created and migration run. ⏳ Next: sign up / log in pages, protected routes | 🟡 In progress |
| 4 | Dashboard page | Readiness bar chart, skill gap arcs, today's plan, streak heatmap, all from real data | |
| 5 | Analyze a job | Paste a posting → a Supabase Edge Function finds the skills → save job + match score | |
| 6 | Roadmap page | Generate a week-by-week plan from the gaps, week tabs, tick tasks off | |
| 7 | Skill detail + My skills | Your level vs. job, demand across saved jobs, set your own skill levels | |
| 8 | Polish | Loading / empty / error states, mobile layout, accessibility, tests with Vitest | |
| 9 | Deploy | Frontend on Vercel, environment variables, Supabase auth URLs, README with screenshots | |
