import { useCallback, useEffect, useState } from 'react'
import { archiveOtherRoadmaps, createRoadmap, getActiveRoadmap, listJobs, setTaskDone, type NewWeek } from '../lib/api'

type Roadmap = NonNullable<Awaited<ReturnType<typeof getActiveRoadmap>>>
export type RoadmapWeek = Roadmap['weeks'][number]
export type RoadmapTask = RoadmapWeek['tasks'][number]
export type ActiveRoadmap = Omit<Roadmap, 'weeks'> & { weeks: RoadmapWeek[] }

type Loaded = { key: number; roadmap: ActiveRoadmap | null; jobs: Awaited<ReturnType<typeof listJobs>> }
type State = { status: 'loading' } | { status: 'error'; message: string } | ({ status: 'ready' } & Omit<Loaded, 'key'>)

function sortRoadmap(roadmap: Roadmap | null): ActiveRoadmap | null {
  if (!roadmap) return null
  return {
    ...roadmap,
    weeks: [...roadmap.weeks]
      .sort((a, b) => a.week_number - b.week_number)
      .map((week) => ({ ...week, tasks: [...week.tasks].sort((a, b) => a.position - b.position) })),
  }
}

export function useRoadmap() {
  const [attempt, setAttempt] = useState(0)
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [loadError, setLoadError] = useState<{ key: number; message: string } | null>(null)
  const [pendingIds, setPendingIds] = useState<ReadonlySet<string>>(new Set())
  const [taskError, setTaskError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    Promise.all([getActiveRoadmap(), listJobs()])
      .then(([roadmap, jobs]) => {
        if (active) setLoaded({ key: attempt, roadmap: sortRoadmap(roadmap), jobs })
      })
      .catch((err: unknown) => {
        if (active) setLoadError({ key: attempt, message: err instanceof Error ? err.message : 'Something went wrong.' })
      })
    return () => {
      active = false
    }
  }, [attempt])

  const state: State =
    loadError && loadError.key === attempt
      ? { status: 'error', message: loadError.message }
      : loaded && loaded.key === attempt
        ? { status: 'ready', roadmap: loaded.roadmap, jobs: loaded.jobs }
        : { status: 'loading' }

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  const setCompletedAt = useCallback((taskId: string, completedAt: string | null) => {
    setLoaded((current) => {
      if (!current?.roadmap) return current
      const weeks = current.roadmap.weeks.map((week) => ({
        ...week,
        tasks: week.tasks.map((task) => (task.id === taskId ? { ...task, completed_at: completedAt } : task)),
      }))
      return { ...current, roadmap: { ...current.roadmap, weeks } }
    })
  }, [])

  const toggleTask = useCallback(
    async (task: RoadmapTask) => {
      if (pendingIds.has(task.id)) return
      const done = !task.completed_at
      setTaskError(null)
      setPendingIds((ids) => new Set(ids).add(task.id))
      setCompletedAt(task.id, done ? new Date().toISOString() : null)
      try {
        await setTaskDone(task.id, done)
      } catch (err) {
        setCompletedAt(task.id, task.completed_at)
        setTaskError(err instanceof Error ? err.message : 'Could not save the task. Please try again.')
      } finally {
        setPendingIds((ids) => {
          const next = new Set(ids)
          next.delete(task.id)
          return next
        })
      }
    },
    [pendingIds, setCompletedAt],
  )

  const create = useCallback(
    async (input: { title: string; jobId: string; dailyMinutes: number; weeks: NewWeek[] }) => {
      const roadmap = await createRoadmap(input)
      await archiveOtherRoadmaps(roadmap.id).catch(() => undefined)
      setAttempt((n) => n + 1)
    },
    [],
  )

  return { state, reload, toggleTask, pendingIds, taskError, create }
}
