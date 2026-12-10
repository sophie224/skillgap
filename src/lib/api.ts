import type { SkillImportance, TaskKind } from './database.types'
import { matchScore } from './match'
import { supabase } from './supabase'

type SupabaseResult = { data: unknown; error: { message: string } | null }

function unwrap<R extends SupabaseResult>(result: R): NonNullable<R['data']> {
  if (result.error) throw new Error(result.error.message)
  return result.data as NonNullable<R['data']>
}

function unwrapMaybe<R extends SupabaseResult>(result: R): R['data'] | null {
  if (result.error) throw new Error(result.error.message)
  return result.data
}

async function currentUserId(): Promise<string> {
  const { data } = await supabase.auth.getUser()
  if (!data.user) throw new Error('Not signed in')
  return data.user.id
}

export async function getProfile() {
  const userId = await currentUserId()
  return unwrap(await supabase.from('profiles').select('*').eq('id', userId).single())
}

export async function updateProfile(changes: { full_name?: string; target_role?: string; daily_minutes?: number }) {
  const userId = await currentUserId()
  return unwrap(await supabase.from('profiles').update(changes).eq('id', userId).select().single())
}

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

export async function listJobs() {
  return unwrap(await supabase.from('jobs').select('id, title, company, created_at').order('created_at', { ascending: false }))
}

export async function getJob(jobId: string) {
  return unwrap(await supabase.from('jobs').select('*').eq('id', jobId).single())
}

export type NewJobSkill = { skillId: number; requiredLevel: number; importance: SkillImportance }

export async function createJob(job: { title: string; company?: string; url?: string; description: string }, skills: NewJobSkill[]) {
  const userId = await currentUserId()
  const saved = unwrap(await supabase.from('jobs').insert({ ...job, user_id: userId }).select().single())

  if (skills.length > 0) {
    const { error } = await supabase
      .from('job_skills')
      .insert(skills.map((s) => ({ job_id: saved.id, skill_id: s.skillId, required_level: s.requiredLevel, importance: s.importance })))
    if (error) {
      await supabase.from('jobs').delete().eq('id', saved.id)
      throw new Error(error.message)
    }
  }
  return saved
}

export async function deleteJob(jobId: string) {
  unwrap(await supabase.from('jobs').delete().eq('id', jobId))
}

export async function getJobSkillGaps(jobId: string) {
  return unwrap(await supabase.from('job_skill_gaps').select('*').eq('job_id', jobId).order('gap', { ascending: false }))
}

export async function getJobMatchScore(jobId: string) {
  return unwrap(await supabase.rpc('job_match_score', { p_job_id: jobId }))
}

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

export async function createRoadmap(input: { title: string; jobId?: string; dailyMinutes?: number; weeks: NewWeek[] }) {
  const userId = await currentUserId()
  const roadmap = unwrap(
    await supabase
      .from('roadmaps')
      .insert({ user_id: userId, title: input.title, job_id: input.jobId ?? null, daily_minutes: input.dailyMinutes ?? 25 })
      .select()
      .single(),
  )

  try {
    await insertWeeks(roadmap.id, input.weeks)
  } catch (err) {
    await supabase.from('roadmaps').delete().eq('id', roadmap.id)
    throw err
  }
  return roadmap
}

async function insertWeeks(roadmapId: string, weeks: NewWeek[]) {
  for (const [index, week] of weeks.entries()) {
    const savedWeek = unwrap(
      await supabase
        .from('roadmap_weeks')
        .insert({ roadmap_id: roadmapId, week_number: index + 1, skill_id: week.skillId, title: week.title })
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
}

export async function setTaskDone(taskId: string, done: boolean) {
  unwrap(await supabase.rpc('complete_task', { p_task_id: taskId, p_done: done }))
}

export async function getStreak() {
  return unwrap(await supabase.rpc('current_streak'))
}

export async function getActivity(fromDay: string) {
  const rows = unwrap(await supabase.from('activity_log').select('day, minutes').gte('day', fromDay))
  const byDay = new Map<string, number>()
  for (const row of rows) byDay.set(row.day, (byDay.get(row.day) ?? 0) + row.minutes)
  return byDay
}

export async function getJobsWithScores(limit?: number) {
  const query = supabase.from('jobs').select('id, title, company, url, created_at').order('created_at', { ascending: false })
  const jobs = unwrap(await (limit ? query.limit(limit) : query))
  if (jobs.length === 0) return []

  const ids = jobs.map((job) => job.id)
  const gapRows = unwrap(
    await supabase.from('job_skill_gaps').select('job_id, skill_id, skill_name, importance, required_level, user_level, gap').in('job_id', ids),
  )

  return jobs.map((job) => {
    const rows = gapRows.filter((row) => row.job_id === job.id)
    const skills = rows.map((row) => ({
      skillId: row.skill_id,
      name: row.skill_name,
      importance: row.importance,
      requiredLevel: row.required_level,
      userLevel: row.user_level,
    }))
    return { ...job, score: matchScore(skills), gapCount: rows.filter((row) => row.gap > 0).length }
  })
}

export type AnalyzedSkill = { skillId: number; name: string; importance: SkillImportance; requiredLevel: number }
export type SkillMention = { start: number; end: number; skillId: number }
export type JobAnalysis = { title: string; skills: AnalyzedSkill[]; mentions: SkillMention[] }

export async function analyzeJob(text: string): Promise<JobAnalysis> {
  const { data, error } = await supabase.functions.invoke<JobAnalysis>('analyze-job', { body: { text } })
  if (error) {
    const response: unknown = 'context' in error ? error.context : null
    if (response instanceof Response) {
      const body = await response.json().catch(() => null)
      if (body && typeof body.error === 'string') throw new Error(body.error)
    }
    throw new Error('Could not analyze the posting. Is the analyze-job function deployed?')
  }
  if (!data) throw new Error('The analysis came back empty.')
  return data
}

export async function archiveOtherRoadmaps(keepRoadmapId: string) {
  unwrap(await supabase.from('roadmaps').update({ status: 'archived' }).eq('status', 'active').neq('id', keepRoadmapId))
}

export async function getSkillOverview() {
  const [skills, mine, jobs, demand] = await Promise.all([
    listSkills(),
    getMySkills(),
    listJobs(),
    supabase.from('job_skill_gaps').select('job_id, skill_id, required_level, importance').then(unwrap),
  ])
  const levels = new Map<number, number>()
  for (const row of mine) if (row.skill) levels.set(row.skill.id, row.level)
  return { skills, levels, jobs, demand }
}
