import { Link } from 'react-router-dom'
import type { DashboardData, PlanTask } from '../../hooks/useDashboard'
import { Card } from '../Card'

type Props = {
  week: DashboardData['week']
  hasRoadmap: boolean
  taskError: string | null
  pendingIds: ReadonlySet<string>
  onToggle: (task: PlanTask) => void
}

export function WeekCard({ week, hasRoadmap, taskError, pendingIds, onToggle }: Props) {
  if (!week) {
    return (
      <Card title="This week">
        <p className="text-sm text-muted">
          {hasRoadmap ? 'Your roadmap has no tasks yet.' : 'No learning plan yet. Build one from your gaps and your tasks show up here.'}
        </p>
        <Link
          to="/roadmap"
          className="mt-auto flex min-h-11 items-center justify-center rounded-xl border border-line-strong text-sm font-semibold transition-colors hover:border-you focus-visible:outline-2 focus-visible:outline-you"
        >
          {hasRoadmap ? 'Open roadmap' : 'Build a roadmap'}
        </Link>
      </Card>
    )
  }

  const done = week.tasks.filter((task) => task.completed_at).length

  return (
    <Card
      title={
        <>
          Week <span className="font-mono">{week.number}</span> · {week.title}
        </>
      }
      aside={
        <span className="font-mono text-sm text-muted">
          {done} / {week.tasks.length} done
        </span>
      }
    >
      <ul className="flex flex-col gap-2">
        {week.tasks.map((task) => (
          <li key={task.id}>
            <label className="flex min-h-13 cursor-pointer items-center has-disabled:cursor-wait has-disabled:opacity-70 gap-3 rounded-2xl bg-raised px-4 text-sm">
              <input
                type="checkbox"
                checked={Boolean(task.completed_at)}
                onChange={() => onToggle(task)}
                disabled={pendingIds.has(task.id)}
                className="size-5 shrink-0 accent-you"
              />
              <span className={`flex-1 ${task.completed_at ? 'text-muted line-through' : ''}`}>{task.title}</span>
              <span className="font-mono text-xs text-muted">{task.minutes}m</span>
            </label>
          </li>
        ))}
      </ul>
      {taskError && (
        <p role="alert" className="text-sm text-danger">
          {taskError}
        </p>
      )}
    </Card>
  )
}
