# Database and data API

There is **no separate backend server**. The React app talks straight to
Supabase, which gives us:

- **Postgres**: the tables below (`supabase/migrations/…_initial_schema.sql`)
- **An automatic REST API** over those tables, used through `@supabase/supabase-js`
- **Row Level Security (RLS)**: rules inside Postgres so each user can only
  read and write their own rows. This is what keeps the data safe, even though
  the browser talks to the database directly.

## Tables

```
auth.users (Supabase) ──1:1── profiles
                                  │
         ┌──────────────┬─────────┴───────┬──────────────┐
    user_skills        jobs            roadmaps       activity_log
         │               │                 │
         │          job_skills       roadmap_weeks
         │               │                 │
         └──── skills ───┘               tasks
           (shared catalog)
```

| Table | What it stores |
|---|---|
| `profiles` | One per user: name, target role, minutes per day. Created automatically on sign-up. |
| `skills` | Shared list of skills (React, SQL, Docker…). 20 starter skills included. |
| `user_skills` | Your level (0–100) for each skill. |
| `jobs` | Job postings you pasted. |
| `job_skills` | Skills each job asks for, required level, and *required* or *nice to have*. |
| `roadmaps` | A learning plan for a job. |
| `roadmap_weeks` | Week 1, 2, 3… each focused on one skill. |
| `tasks` | To-dos in a week (course, video, exercise…), with minutes and a done time. |
| `activity_log` | One row each time you study. Powers the streak and heatmap. |

## Views and functions

| Name | Type | Returns |
|---|---|---|
| `job_skill_gaps` | view | Per job and skill: required level, your level, and the gap |
| `job_match_score(job_id)` | function | Match % for a job. Required skills count double. |
| `current_streak()` | function | Days in a row you studied |
| `complete_task(task_id, done)` | function | Ticks a task and logs the study time in one call |
| `seed_demo_data(user_id)` | function (internal) | Fills a guest demo account with example skills, 3 jobs, a roadmap and 12 weeks of activity. Runs from the `seed_demo_on_anonymous_signup` trigger when a guest signs in; nobody can call it from the browser. |

| `delete_old_demo_users()` | function (internal) | Deletes guest demo accounts older than 7 days; their data goes with them. Runs every Monday at 03:00 UTC from the pg_cron job `delete-old-demo-users`. |

`skills` is read-only for users: the open insert policy was removed in `20261210120000_demo_data.sql`.

## Data API (`src/lib/api.ts`)

Pages call these functions. They never use `supabase` directly.

| Function | Used on | Supabase call |
|---|---|---|
| `getProfile()` / `updateProfile()` | Settings, greeting | `profiles` select / update |
| `listSkills()` | Skill pickers | `skills` select |
| `getMySkills()` / `setMySkillLevel()` | My skills | `user_skills` select / upsert |
| `listJobs()` / `getJob()` | Saved jobs | `jobs` select |
| `createJob(job, skills)` / `deleteJob()` | Analyze a job | `jobs` + `job_skills` insert |
| `getJobSkillGaps(jobId)` | Dashboard arcs, Skill detail | `job_skill_gaps` view |
| `getJobMatchScore(jobId)` | Dashboard readiness | `rpc('job_match_score')` |
| `getActiveRoadmap()` | Dashboard, Roadmap | `roadmaps` with weeks and tasks nested |
| `analyzeJob(text)` | Analyze a job | Edge Function `analyze-job` (skills found + where they appear) |
| `createRoadmap(input)` / `archiveOtherRoadmaps(id)` | Roadmap builder | `roadmaps` + `roadmap_weeks` + `tasks` insert (removed again if a part fails), old active ones archived |
| `getSkillOverview()` | My skills, Skill detail | `skills` + `user_skills` + `jobs` + `job_skill_gaps` for all jobs |
| `getJobsWithScores(limit)` | Dashboard saved jobs | latest `jobs` + `job_skill_gaps` + `rpc('job_match_score')` per job |
| `createRoadmap(…)` | After analyzing a job | `roadmaps` + `roadmap_weeks` + `tasks` insert |
| `setTaskDone(taskId, done)` | Task checkboxes | `rpc('complete_task')` |
| `getStreak()` | Streak card | `rpc('current_streak')` |
| `getActivity(fromDay)` | Heatmap | `activity_log` select |

Coming in step 5: an **Edge Function** `analyze-job` (TypeScript, runs on
Supabase) that reads a job description and returns the skills it asks for.

## Tested

The migration was run on a local Postgres with Supabase-style `auth` stubs and
checked with two users: gaps, match score (55% for the test job), streak and
task completion work, and the second user could see none of the first user's
data. Inserting into another user's roadmap was blocked by RLS.
