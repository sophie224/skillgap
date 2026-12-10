import { useCallback, useEffect, useState } from 'react'
import { getActiveRoadmap, getActivity, getJobMatchScore, getJobSkillGaps, getJobsWithScores, getProfile, getStreak, listJobs, setTaskDone } from '../lib/api'
import { dayKey, heatmapStart, type SkillGap } from '../lib/dashboard'

type Roadmap = NonNullable<Awaited<ReturnType<typeof getActiveRoadmap>>>
type Week = Roadmap['weeks'][number]
export type PlanTask = Week['tasks'][number]

export type DashboardData = {
  firstName: string
  jobs: Awaited<ReturnType<typeof listJobs>>
  savedJobs: Awaited<ReturnType<typeof getJobsWithScores>>
  target: { id: string; title: string; company: string | null; score: number; gaps: SkillGap[] } | null
  week: { id: string; number: number; title: string; skillName: string | null; tasks: PlanTask[] } | null
  hasRoadmap: boolean
  streak: number
  activity: Map<string, number>
  today: Date
}

type Result = { status: 'error'; message: string } | { status: 'ready'; data: DashboardData }
type Loaded = { key: string; result: Result }
type State = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; data: DashboardData; refreshing: boolean }

function currentWeek(roadmap: Roadmap | null) {
  if (!roadmap || roadmap.weeks.length === 0) return null
  const weeks = roadmap.weeks.map((week) => ({ ...week, tasks: [...week.tasks].sort((a, b) => a.position - b.position) }))
  const week = weeks.find((w) => w.tasks.some((task) => !task.completed_at)) ?? weeks[weeks.length - 1]
  return { id: week.id, number: week.week_number, title: week.title, skillName: week.skill?.name ?? null, tasks: week.tasks }
}

async function loadActivity() {
  const [streak, activity] = await Promise.all([getStreak(), getActivity(dayKey(heatmapStart(new Date())))])
  return { streak, activity }
}

async function loadDashboard(selectedJobId: string | null): Promise<DashboardData> {
  const [profile, jobs, savedJobs, roadmap, progress] = await Promise.all([
    getProfile(),
    listJobs(),
    getJobsWithScores(3),
    getActiveRoadmap(),
    loadActivity(),
  ])

  const targetJob =
    jobs.find((job) => job.id === selectedJobId) ?? jobs.find((job) => job.id === roadmap?.job_id) ?? jobs[0] ?? null

  let target: DashboardData['target'] = null
  if (targetJob) {
    const [gaps, score] = await Promise.all([getJobSkillGaps(targetJob.id), getJobMatchScore(targetJob.id)])
    target = { id: targetJob.id, title: targetJob.title, company: targetJob.company, score, gaps }
  }

  return {
    firstName: profile.full_name?.trim().split(/\s+/)[0] ?? '',
    jobs,
    savedJobs,
    target,
    week: currentWeek(roadmap),
    hasRoadmap: roadmap !== null,
    today: new Date(),
    ...progress,
  }
}

export function useDashboard(selectedJobId: string | null) {
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [taskErrorState, setTaskErrorState] = useState<{ key: string; message: string } | null>(null)
  const [pendingIds, setPendingIds] = useState<ReadonlySet<string>>(new Set())
  const [attempt, setAttempt] = useState(0)
  const key = `${selectedJobId ?? ''}#${attempt}`

  useEffect(() => {
    let active = true
    loadDashboard(selectedJobId)
      .then((data) => {
        if (active) setLoaded({ key, result: { status: 'ready', data } })
      })
      .catch((err: unknown) => {
        if (active) setLoaded({ key, result: { status: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' } })
      })
    return () => {
      active = false
    }
  }, [selectedJobId, key])

  const state: State = !loaded
    ? { status: 'loading' }
    : loaded.result.status === 'ready'
      ? { status: 'ready', data: loaded.result.data, refreshing: loaded.key !== key }
      : loaded.key === key
        ? loaded.result
        : { status: 'loading' }
  const taskError = taskErrorState && taskErrorState.key === key ? taskErrorState.message : null

  const setData = useCallback((change: (data: DashboardData) => DashboardData) => {
    setLoaded((current) =>
      current && current.result.status === 'ready' ? { ...current, result: { status: 'ready', data: change(current.result.data) } } : current,
    )
  }, [])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  const updateTask = useCallback(
    (taskId: string, completedAt: string | null) =>
      setData((data) =>
        data.week
          ? {
              ...data,
              week: { ...data.week, tasks: data.week.tasks.map((task) => (task.id === taskId ? { ...task, completed_at: completedAt } : task)) },
            }
          : data,
      ),
    [setData],
  )

  const toggleTask = useCallback(
    async (task: PlanTask) => {
      if (pendingIds.has(task.id)) return
      const done = !task.completed_at
      setTaskErrorState(null)
      setPendingIds((ids) => new Set(ids).add(task.id))
      updateTask(task.id, done ? new Date().toISOString() : null)
      try {
        await setTaskDone(task.id, done)
        const progress = await loadActivity()
        setData((data) => ({ ...data, ...progress }))
      } catch (err) {
        updateTask(task.id, task.completed_at)
        setTaskErrorState({ key, message: err instanceof Error ? err.message : 'Could not save the task. Please try again.' })
      } finally {
        setPendingIds((ids) => {
          const next = new Set(ids)
          next.delete(task.id)
          return next
        })
      }
    },
    [pendingIds, key, updateTask, setData],
  )

  return { state, reload, toggleTask, taskError, pendingIds }
}
