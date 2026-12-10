import type { ActiveRoadmap } from '../../hooks/useRoadmap'

type Props = {
  roadmap: ActiveRoadmap
  onNew: () => void
}

export function RoadmapHeader({ roadmap, onNew }: Props) {
  const tasks = roadmap.weeks.flatMap((week) => week.tasks)
  const done = tasks.filter((task) => task.completed_at).length
  const percent = tasks.length === 0 ? 0 : Math.round((100 * done) / tasks.length)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="font-mono text-sm text-muted uppercase">
            Roadmap · {roadmap.weeks.length} weeks · {roadmap.daily_minutes} min a day
          </p>
          <h1 className="mt-2.5 font-display text-3xl leading-tight font-semibold tracking-tight md:text-[40px]">
            {roadmap.job ? (
              <>
                Your plan for <span className="text-you">{roadmap.job.title}</span>
              </>
            ) : (
              roadmap.title
            )}
          </h1>
        </div>
        <button
          type="button"
          onClick={onNew}
          className="min-h-11 rounded-xl border border-line-strong px-4 text-sm font-semibold transition-colors hover:border-you focus-visible:outline-2 focus-visible:outline-you"
        >
          New roadmap
        </button>
      </div>
      <div className="flex items-center gap-4">
        <div
          className="h-2.5 flex-1 overflow-hidden rounded-full bg-raised"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Roadmap progress"
        >
          <div className="h-full rounded-full bg-you transition-[width]" style={{ width: `${percent}%` }} />
        </div>
        <span className="font-mono text-sm text-muted">
          {done} / {tasks.length} tasks · {percent}%
        </span>
      </div>
      {tasks.length > 0 && done === tasks.length && (
        <p role="status" className="rounded-2xl border border-success/30 bg-success/10 px-4 py-3 text-sm font-semibold text-success">
          Roadmap complete. Update your skill levels, then click New roadmap for your next goal.
        </p>
      )}
    </div>
  )
}
