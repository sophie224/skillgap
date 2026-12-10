create function public.seed_demo_data(p_user uuid)
returns void
language plpgsql
security definer set search_path = ''
as $$
declare
  v_user    uuid := p_user;
  v_job_1   uuid;
  v_job_2   uuid;
  v_job_3   uuid;
  v_roadmap uuid;
  v_week_1  uuid;
  v_week_2  uuid;
begin
  if exists (select 1 from public.jobs where user_id = v_user) then
    return;
  end if;

  insert into public.user_skills (user_id, skill_id, level)
  select v_user, s.id, v.level
  from (values
    ('react', 85), ('typescript', 70), ('html-css', 80), ('rest-apis', 65), ('git', 75),
    ('tailwind', 70), ('testing-vitest', 25), ('sql', 45), ('docker', 20), ('accessibility', 30)
  ) as v(slug, level)
  join public.skills s on s.slug = v.slug
  on conflict (user_id, skill_id) do update set level = excluded.level, updated_at = now();

  insert into public.jobs (user_id, title, company, url, description)
  values (v_user, 'Frontend Developer', 'Acme', 'https://example.com/demo/acme',
          'Demo job: build screens in React and TypeScript, cover them with automated tests, write SQL queries.')
  returning id into v_job_1;

  insert into public.jobs (user_id, title, company, url, description)
  values (v_user, 'React Engineer', 'Nordlight', 'https://example.com/demo/nordlight',
          'Demo job: React, TypeScript, Tailwind CSS and accessibility.')
  returning id into v_job_2;

  insert into public.jobs (user_id, title, company, url, description)
  values (v_user, 'Full-stack Developer', 'Kettle', 'https://example.com/demo/kettle',
          'Demo job: React, Node.js, PostgreSQL, Docker and CI/CD.')
  returning id into v_job_3;

  insert into public.job_skills (job_id, skill_id, required_level, importance)
  select j.job_id, s.id, j.required_level, j.importance::public.skill_importance
  from (values
    (v_job_1, 'react', 80, 'required'), (v_job_1, 'typescript', 70, 'required'), (v_job_1, 'html-css', 60, 'required'),
    (v_job_1, 'rest-apis', 60, 'required'), (v_job_1, 'git', 50, 'required'), (v_job_1, 'testing-vitest', 75, 'required'),
    (v_job_1, 'sql', 70, 'required'), (v_job_1, 'tailwind', 40, 'nice_to_have'), (v_job_1, 'docker', 50, 'nice_to_have'),
    (v_job_1, 'accessibility', 50, 'nice_to_have'),
    (v_job_2, 'react', 85, 'required'), (v_job_2, 'typescript', 75, 'required'), (v_job_2, 'tailwind', 60, 'required'),
    (v_job_2, 'accessibility', 60, 'required'), (v_job_2, 'testing-library', 50, 'nice_to_have'),
    (v_job_3, 'react', 70, 'required'), (v_job_3, 'nodejs', 70, 'required'), (v_job_3, 'postgresql', 70, 'required'),
    (v_job_3, 'docker', 60, 'required'), (v_job_3, 'ci-cd', 50, 'nice_to_have'), (v_job_3, 'git', 60, 'required')
  ) as j(job_id, slug, required_level, importance)
  join public.skills s on s.slug = j.slug;

  if not exists (select 1 from public.roadmaps where user_id = v_user and status = 'active') then
    insert into public.roadmaps (user_id, job_id, title, daily_minutes)
    values (v_user, v_job_1, 'Frontend Developer at Acme', 45)
    returning id into v_roadmap;

    insert into public.roadmap_weeks (roadmap_id, week_number, skill_id, title)
    values (v_roadmap, 1, (select id from public.skills where slug = 'testing-vitest'), 'Testing basics')
    returning id into v_week_1;

    insert into public.roadmap_weeks (roadmap_id, week_number, skill_id, title)
    values (v_roadmap, 2, (select id from public.skills where slug = 'sql'), 'SQL you will use')
    returning id into v_week_2;

    insert into public.tasks (week_id, title, kind, minutes, position, resource_url, completed_at) values
      (v_week_1, 'Read: why we test React components', 'article', 10, 0, 'https://testing-library.com/docs/guiding-principles', now() - interval '1 day'),
      (v_week_1, 'Write your first test with Vitest', 'exercise', 20, 1, 'https://vitest.dev/guide/', now()),
      (v_week_1, 'Quiz: queries and matchers', 'quiz', 15, 2, 'https://testing-library.com/docs/queries/about', null),
      (v_week_2, 'SELECT, WHERE and ORDER BY', 'course', 25, 0, 'https://sqlbolt.com/lesson/select_queries_introduction', null),
      (v_week_2, 'Joins with two tables', 'exercise', 30, 1, 'https://sqlbolt.com/lesson/select_queries_with_joins', null);
  end if;

  insert into public.activity_log (user_id, day, minutes)
  select v_user, d::date, 15 + (extract(doy from d)::int * 7) % 40
  from generate_series(current_date - 13, current_date, interval '1 day') as d;

  insert into public.activity_log (user_id, day, minutes)
  select v_user, d::date, 10 + (extract(doy from d)::int * 11) % 50
  from generate_series(current_date - 83, current_date - 16, interval '1 day') as d
  where extract(doy from d)::int % 3 <> 0;
end
$$;

revoke execute on function public.seed_demo_data(uuid) from public, anon, authenticated;

create function public.handle_new_demo_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  perform public.seed_demo_data(new.id);
  return new;
end;
$$;

revoke execute on function public.handle_new_demo_user() from public, anon, authenticated;

create trigger seed_demo_on_anonymous_signup
  after insert on auth.users
  for each row
  when (new.is_anonymous)
  execute function public.handle_new_demo_user();

drop policy "add skills" on public.skills;
