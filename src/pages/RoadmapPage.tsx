import { useState } from 'react'
import { Card } from '../components/Card'
import { PageError } from '../components/PageError'
import { RoadmapBuilder } from '../components/roadmap/RoadmapBuilder'
import { RoadmapEmpty } from '../components/roadmap/RoadmapEmpty'
import { RoadmapHeader } from '../components/roadmap/RoadmapHeader'
import { RoadmapSkeleton } from '../components/roadmap/RoadmapSkeleton'
import { TaskItem } from '../components/roadmap/TaskItem'
import { WeekTabs } from '../components/roadmap/WeekTabs'
import { useRoadmap } from '../hooks/useRoadmap'
import { usePageTitle } from '../hooks/usePageTitle'

export function RoadmapPage() {
  usePageTitle('Roadmap')
  const { state, reload, toggleTask, pendingIds, taskError, create } = useRoadmap()
  const [building, setBuilding] = useState(false)
  const [selectedWeekId, setSelectedWeekId] = useState<string | null>(null)

  if (state.status === 'loading') return <RoadmapSkeleton />
  if (state.status === 'error') return <PageError title="Could not load your roadmap" message={state.message} onRetry={reload} />
  if (state.jobs.length === 0) return <RoadmapEmpty />

  const { roadmap, jobs } = state

  if (!roadmap || building) {
    return (
      <RoadmapBuilder
        jobs={jobs}
        defaultJobId={roadmap?.job_id ?? null}
        replacing={Boolean(roadmap)}
        onCancel={roadmap ? () => setBuilding(false) : undefined}
        onCreate={async (input) => {
          await create(input)
          setBuilding(false)
          setSelectedWeekId(null)
        }}
      />
    )
  }

  const defaultWeek = roadmap.weeks.find((week) => week.tasks.some((task) => !task.completed_at)) ?? roadmap.weeks[roadmap.weeks.length - 1]
  const week = roadmap.weeks.find((w) => w.id === selectedWeekId) ?? defaultWeek

  return (
    <div className="flex flex-col gap-6">
      <RoadmapHeader roadmap={roadmap} onNew={() => setBuilding(true)} />
      {week ? (
        <>
          <WeekTabs weeks={roadmap.weeks} selectedId={week.id} onSelect={setSelectedWeekId} />
          <div id="week-panel" role="tabpanel" aria-labelledby={`week-tab-${week.id}`}>
            <Card
              title={
                <>
                  Week <span className="font-mono">{week.week_number}</span> · {week.title}
                </>
              }
              aside={
                <span className="font-mono text-sm text-muted">
                  {week.tasks.filter((task) => task.completed_at).length} / {week.tasks.length} done ·{' '}
                  {week.tasks.reduce((sum, task) => sum + task.minutes, 0)} min
                </span>
              }
            >
              <ul className="flex flex-col gap-2">
                {week.tasks.map((task) => (
                  <TaskItem key={task.id} task={task} pending={pendingIds.has(task.id)} onToggle={() => toggleTask(task)} />
                ))}
              </ul>
              {taskError && (
                <p role="alert" className="text-sm text-danger">
                  {taskError}
                </p>
              )}
            </Card>
          </div>
        </>
      ) : (
        <p className="text-muted">This roadmap has no weeks yet.</p>
      )}
    </div>
  )
}
