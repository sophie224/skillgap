// The app's data API. Pages call these functions, never supabase directly,
// so all database access lives in one place.
//
// There is no separate backend server: Supabase exposes the Postgres tables
// as a REST API, and Row Level Security (see the migration) makes sure each
// user only reads and writes their own rows.

import type { SkillImportance, TaskKind } from './database.types'
import { supabase } from './supabase'

type SupabaseResult = { data: unknown; error: { message: string } | null }

// Throws the Supabase error so callers can use try/catch (or React Query later).
// After a successful query, data is always there.
function unwrap<R extends SupabaseResult>(result: R): NonNullable<R['data']> {
  if (result.error) throw new Error(result.error.message)
  return result.data as NonNullable<R['data']>
}

// Same, for queries where "no row" is a normal answer (maybeSingle).
function unwrapMaybe<R extends SupabaseResult>(result: R): R['data'] | null {
  if (result.error) throw new Error(result.error.message)
  return result.data
}

async function currentUserId(): Promise<string> {
  const { data } = await supabase.auth.getUser()
  if (!data.user) throw new Error('Not signed in')
  return data.user.id
}

// ---------- Profile ----------

export async function getProfile() {
  const userId = await currentUserId()
  return unwrap(await supabase.from('profiles').select('*').eq('id', userId).single())
}

export async function updateProfile(changes: { full_name?: string; target_role?: string; daily_minutes?: number }) {
  const userId = await currentUserId()
  return unwrap(await supabase.from('profiles').update(changes).eq('id', userId).select().single())
}

// ---------- Skills ----------

export async function listSkills() {
  return unwrap(await supabase.from('skills').select('*').order('name'))
}

export async function getMySkills() {
  return unwrap(await supabase.from('user_skills').select('level, updated_at, skill:skills(id, name, slug, category)'))
}

export async function setMySkillLevel(skillId: number, level: number) {
  const userId = await currentUserId()
  return unwrap(
    await supabase
      .from('user_skills')
      .upsert({ user_id: userId, skill_id: skillId, level, updated_at: new Date().toISOString() })
      .select()
      .single(),
  )
}

// ---------- Jobs ----------

export async function listJobs() {
  return unwrap(await supabase.from('jobs').select('id, title, company, created_at').order('created_at', { ascending: false }))
}

export async function getJob(jobId: string) {
  return unwrap(await supabase.from('jobs').select('*').eq('id', jobId).single())
}

export type NewJobSkill = { skillId: number; requiredLevel: number; importance: SkillImportance }

// Saves a job and the skills found in it.
// (Step 5 adds an Edge Function that finds the skills automatically.)
export async function createJob(job: { title: string; company?: string; url?: string; description: string }, skills: NewJobSkill[]) {
  const userId = await currentUserId()
  const saved = unwrap(await supabase.from('jobs').insert({ ...job, user_id: userId }).select().single())

  if (skills.length > 0) {
    unwrap(
      await supabase.from('job_skills').insert(
        skills.map((s) => ({ job_id: saved.id, skill_id: s.skillId, required_level: s.requiredLevel, importance: s.importance })),
      ),
    )
  }
  return saved
}

export async function deleteJob(jobId: string) {
  unwrap(await supabase.from('jobs').delete().eq('id', jobId))
}

// What the job needs vs. what you have, biggest gap first.
export async function getJobSkillGaps(jobId: string) {
  return unwrap(await supabase.from('job_skill_gaps').select('*').eq('job_id', jobId).order('gap', { ascending: false }))
}

export async function getJobMatchScore(jobId: string) {
  return unwrap(await supabase.rpc('job_match_score', { p_job_id: jobId }))
}

// ---------- Roadmaps ----------

export async function getActiveRoadmap() {
  return unwrapMaybe(
    await supabase
      .from('roadmaps')
      .select('*, job:jobs(title, company), weeks:roadmap_weeks(*, skill:skills(name), tasks(*))')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .order('week_number', { referencedTable: 'weeks' })
      .limit(1)
      .maybeSingle(),
  )
}

export type NewWeek = {
  skillId: number | null
  title: string
  tasks: { title: string; kind: TaskKind; minutes: number; resourceUrl?: string }[]
}

// Creates a roadmap with its weeks and tasks.
export async function createRoadmap(input: { title: string; jobId?: string; dailyMinutes?: number; weeks: NewWeek[] }) {
  const userId = await currentUserId()
  const roadmap = unwrap(
    await supabase
      .from('roadmaps')
      .insert({ user_id: userId, title: input.title, job_id: input.jobId ?? null, daily_minutes: input.dailyMinutes ?? 25 })
      .select()
      .single(),
  )

  for (const [index, week] of input.weeks.entries()) {
    const savedWeek = unwrap(
      await supabase
        .from('roadmap_weeks')
        .insert({ roadmap_id: roadmap.id, week_number: index + 1, skill_id: week.skillId, title: week.title })
        .select()
        .single(),
    )
    if (week.tasks.length > 0) {
      unwrap(
        await supabase.from('tasks').insert(
          week.tasks.map((t, position) => ({
            week_id: savedWeek.id,
            title: t.title,
            kind: t.kind,
            minutes: t.minutes,
            resource_url: t.resourceUrl ?? null,
            position,
          })),
        ),
      )
    }
  }
  return roadmap
}

// ---------- Tasks and progress ----------

export async function setTaskDone(taskId: string, done: boolean) {
  unwrap(await supabase.rpc('complete_task', { p_task_id: taskId, p_done: done }))
}

export async function getStreak() {
  return unwrap(await supabase.rpc('current_streak'))
}

// Minutes studied per day since `fromDay` (YYYY-MM-DD), for the heatmap.
export async function getActivity(fromDay: string) {
  const rows = unwrap(await supabase.from('activity_log').select('day, minutes').gte('day', fromDay))
  const byDay = new Map<string, number>()
  for (const row of rows) byDay.set(row.day, (byDay.get(row.day) ?? 0) + row.minutes)
  return byDay
}
