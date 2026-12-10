import type { RoadmapTask } from '../../hooks/useRoadmap'

const KIND_LABELS: Record<RoadmapTask['kind'], string> = {
  course: 'Course',
  video: 'Video',
  article: 'Article',
  docs: 'Docs',
  exercise: 'Exercise',
  project: 'Project',
  quiz: 'Quiz',
}

type Props = {
  task: RoadmapTask
  pending: boolean
  onToggle: () => void
}

export function TaskItem({ task, pending, onToggle }: Props) {
  const done = Boolean(task.completed_at)

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-raised px-4 py-3">
      <label className={`flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3 ${pending ? 'cursor-wait opacity-70' : ''}`}>
        <input type="checkbox" checked={done} disabled={pending} onChange={onToggle} className="size-5 shrink-0 accent-you" />
        <span className={`text-[15px] ${done ? 'text-muted line-through' : ''}`}>{task.title}</span>
      </label>
      <span className="rounded-full border border-line-strong px-2.5 py-1 text-xs font-semibold text-muted">{KIND_LABELS[task.kind]}</span>
      <span className="w-12 text-right font-mono text-xs text-muted">{task.minutes}m</span>
      {task.resource_url ? (
        <a
          href={task.resource_url}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-you hover:text-you-hover focus-visible:outline-2 focus-visible:outline-you"
        >
          Open
          <span className="sr-only"> {task.title} (opens in a new tab)</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </a>
      ) : (
        <span className="w-[74px]" aria-hidden="true" />
      )}
    </li>
  )
}
