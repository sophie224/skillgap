-- SkillGap: initial database schema
-- Run this in Supabase: Dashboard -> SQL Editor -> paste -> Run
-- (or with the Supabase CLI: `supabase db push`).

-- ============================================================
-- 1. TYPES
-- ============================================================

create type public.skill_importance as enum ('required', 'nice_to_have');
create type public.roadmap_status   as enum ('active', 'completed', 'archived');
create type public.task_kind        as enum ('course', 'video', 'article', 'docs', 'exercise', 'project', 'quiz');

-- ============================================================
-- 2. TABLES
-- ============================================================

-- One row per user. Created automatically on sign-up (trigger below).
create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  full_name     text,
  target_role   text,
  daily_minutes smallint not null default 25 check (daily_minutes between 5 and 240),
  created_at    timestamptz not null default now()
);

-- Shared catalog of skills (React, SQL, Docker...). Everyone can read it.
create table public.skills (
  id         bigint generated always as identity primary key,
  name       text not null unique,
  slug       text not null unique,
  category   text not null default 'general',
  created_at timestamptz not null default now()
);

-- How good the user is at each skill, 0-100.
create table public.user_skills (
  user_id    uuid   not null references public.profiles (id) on delete cascade,
  skill_id   bigint not null references public.skills (id) on delete cascade,
  level      smallint not null default 0 check (level between 0 and 100),
  updated_at timestamptz not null default now(),
  primary key (user_id, skill_id)
);

-- A job posting the user pasted in.
create table public.jobs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles (id) on delete cascade,
  title       text not null,
  company     text,
  url         text,
  description text not null,
  created_at  timestamptz not null default now()
);

-- Skills a job asks for, and how much.
create table public.job_skills (
  job_id         uuid   not null references public.jobs (id) on delete cascade,
  skill_id       bigint not null references public.skills (id) on delete cascade,
  required_level smallint not null default 70 check (required_level between 0 and 100),
  importance     public.skill_importance not null default 'required',
  primary key (job_id, skill_id)
);

-- A learning plan built for one job.
create table public.roadmaps (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles (id) on delete cascade,
  job_id        uuid references public.jobs (id) on delete set null,
  title         text not null,
  daily_minutes smallint not null default 25,
  status        public.roadmap_status not null default 'active',
  created_at    timestamptz not null default now()
);

-- Week 1, Week 2... of a roadmap. Each week focuses on one skill.
create table public.roadmap_weeks (
  id          uuid primary key default gen_random_uuid(),
  roadmap_id  uuid not null references public.roadmaps (id) on delete cascade,
  week_number smallint not null check (week_number > 0),
  skill_id    bigint references public.skills (id) on delete set null,
  title       text not null,
  unique (roadmap_id, week_number)
);

-- The to-do items inside a week.
create table public.tasks (
  id           uuid primary key default gen_random_uuid(),
  week_id      uuid not null references public.roadmap_weeks (id) on delete cascade,
  title        text not null,
  kind         public.task_kind not null default 'exercise',
  minutes      smallint not null default 20 check (minutes > 0),
  resource_url text,
  position     smallint not null default 0,
  completed_at timestamptz
);

-- One row each time the user studies. Feeds the heatmap and the streak.
create table public.activity_log (
  id      bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  task_id uuid references public.tasks (id) on delete set null,
  day     date not null default current_date,
  minutes smallint not null default 0
);

-- Indexes for the queries the app runs most.
create index jobs_user_id_idx           on public.jobs (user_id, created_at desc);
create index roadmaps_user_id_idx       on public.roadmaps (user_id, status);
create index roadmap_weeks_roadmap_idx  on public.roadmap_weeks (roadmap_id, week_number);
create index tasks_week_id_idx          on public.tasks (week_id, position);
create index activity_log_user_day_idx  on public.activity_log (user_id, day);

-- ============================================================
-- 3. NEW USER -> PROFILE
-- ============================================================

create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- 4. ROW LEVEL SECURITY: each user sees only their own data
-- ============================================================

alter table public.profiles      enable row level security;
alter table public.skills        enable row level security;
alter table public.user_skills   enable row level security;
alter table public.jobs          enable row level security;
alter table public.job_skills    enable row level security;
alter table public.roadmaps      enable row level security;
alter table public.roadmap_weeks enable row level security;
alter table public.tasks         enable row level security;
alter table public.activity_log  enable row level security;

create policy "read own profile"   on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "update own profile" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Skills catalog: anyone signed in can read and add skills (no update/delete).
create policy "read skills" on public.skills for select to authenticated using (true);
create policy "add skills"  on public.skills for insert to authenticated with check (true);

create policy "own user_skills" on public.user_skills for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "own jobs" on public.jobs for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "own job_skills" on public.job_skills for all to authenticated
  using (exists (select 1 from public.jobs j where j.id = job_id and j.user_id = (select auth.uid())))
  with check (exists (select 1 from public.jobs j where j.id = job_id and j.user_id = (select auth.uid())));

create policy "own roadmaps" on public.roadmaps for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "own roadmap_weeks" on public.roadmap_weeks for all to authenticated
  using (exists (select 1 from public.roadmaps r where r.id = roadmap_id and r.user_id = (select auth.uid())))
  with check (exists (select 1 from public.roadmaps r where r.id = roadmap_id and r.user_id = (select auth.uid())));

create policy "own tasks" on public.tasks for all to authenticated
  using (exists (
    select 1 from public.roadmap_weeks w join public.roadmaps r on r.id = w.roadmap_id
    where w.id = week_id and r.user_id = (select auth.uid())))
  with check (exists (
    select 1 from public.roadmap_weeks w join public.roadmaps r on r.id = w.roadmap_id
    where w.id = week_id and r.user_id = (select auth.uid())));

create policy "own activity" on public.activity_log for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- ============================================================
-- 5. VIEWS AND FUNCTIONS the frontend calls
-- ============================================================

-- Per job and skill: what the job needs vs. what the user has.
-- security_invoker = the view respects the RLS policies above.
create view public.job_skill_gaps
with (security_invoker = true) as
select
  js.job_id,
  s.id   as skill_id,
  s.name as skill_name,
  js.importance,
  js.required_level,
  coalesce(us.level, 0)                                as user_level,
  greatest(js.required_level - coalesce(us.level, 0), 0) as gap
from public.job_skills js
join public.jobs   j on j.id = js.job_id
join public.skills s on s.id = js.skill_id
left join public.user_skills us on us.skill_id = js.skill_id and us.user_id = j.user_id;

-- Match score for a job, 0-100. Required skills count twice as much.
create function public.job_match_score(p_job_id uuid)
returns smallint
language sql stable security invoker set search_path = ''
as $$
  select coalesce(round(
    100.0 * sum(least(g.user_level, g.required_level) * case when g.importance = 'required' then 2 else 1 end)
          / nullif(sum(g.required_level * case when g.importance = 'required' then 2 else 1 end), 0)
  ), 0)::smallint
  from public.job_skill_gaps g
  where g.job_id = p_job_id;
$$;

-- Current streak: days in a row (ending today or yesterday) with activity.
create function public.current_streak()
returns integer
language sql stable security invoker set search_path = ''
as $$
  with days as (
    select distinct day from public.activity_log where user_id = (select auth.uid())
  ),
  grouped as (
    select day, day - (row_number() over (order by day))::int as grp from days
  ),
  runs as (
    select max(day) as last_day, count(*) as len from grouped group by grp
  )
  select coalesce((select len from runs where last_day >= current_date - 1 order by last_day desc limit 1), 0)::int;
$$;

-- Mark a task done (or undone) and log the study time, in one call.
create function public.complete_task(p_task_id uuid, p_done boolean default true)
returns void
language plpgsql security invoker set search_path = ''
as $$
declare
  v_minutes smallint;
begin
  update public.tasks
     set completed_at = case when p_done then now() else null end
   where id = p_task_id
  returning minutes into v_minutes;

  if not found then
    raise exception 'Task not found';
  end if;

  if p_done then
    insert into public.activity_log (user_id, task_id, minutes)
    values ((select auth.uid()), p_task_id, v_minutes);
  else
    delete from public.activity_log
     where task_id = p_task_id and user_id = (select auth.uid()) and day = current_date;
  end if;
end;
$$;

-- ============================================================
-- 6. STARTER SKILLS
-- ============================================================

insert into public.skills (name, slug, category) values
  ('React',            'react',            'frontend'),
  ('TypeScript',       'typescript',       'frontend'),
  ('JavaScript',       'javascript',       'frontend'),
  ('HTML & CSS',       'html-css',         'frontend'),
  ('Tailwind CSS',     'tailwind',         'frontend'),
  ('Next.js',          'nextjs',           'frontend'),
  ('Node.js',          'nodejs',           'backend'),
  ('REST APIs',        'rest-apis',        'backend'),
  ('GraphQL',          'graphql',          'backend'),
  ('SQL',              'sql',              'data'),
  ('PostgreSQL',       'postgresql',       'data'),
  ('Testing (Vitest)', 'testing-vitest',   'quality'),
  ('Testing Library',  'testing-library',  'quality'),
  ('Playwright',       'playwright',       'quality'),
  ('Git',              'git',              'tools'),
  ('Docker',           'docker',           'devops'),
  ('CI/CD',            'ci-cd',            'devops'),
  ('Figma',            'figma',            'design'),
  ('Accessibility',    'accessibility',    'frontend'),
  ('Supabase',         'supabase',         'backend');
