import type { KeyboardEvent } from 'react'
import type { RoadmapWeek } from '../../hooks/useRoadmap'

type Props = {
  weeks: RoadmapWeek[]
  selectedId: string
  onSelect: (weekId: string) => void
}

const KEY_STEPS: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_index, count) => count - 1,
}

export function WeekTabs({ weeks, selectedId, onSelect }: Props) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = KEY_STEPS[event.key]
    if (!step) return
    event.preventDefault()
    const index = weeks.findIndex((week) => week.id === selectedId)
    const next = weeks[step(index, weeks.length)]
    onSelect(next.id)
    document.getElementById(`week-tab-${next.id}`)?.focus()
  }

  return (
    <div className="overflow-x-auto">
      <div role="tablist" aria-label="Weeks" onKeyDown={handleKeyDown} className="flex w-max gap-2">
        {weeks.map((week) => {
          const done = week.tasks.length > 0 && week.tasks.every((task) => task.completed_at)
          const selected = week.id === selectedId
          return (
            <button
              key={week.id}
              type="button"
              role="tab"
              id={`week-tab-${week.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              aria-controls="week-panel"
              onClick={() => onSelect(week.id)}
              className={`flex min-h-12 flex-col items-start justify-center rounded-2xl border px-4 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-you ${
                selected ? 'border-fg bg-fg text-canvas' : 'border-line bg-surface text-fg hover:border-line-strong'
              }`}
            >
              <span className={`font-mono text-xs ${selected ? 'text-canvas/70' : 'text-muted'}`}>
                Week {week.week_number}
                {done ? ' ✓' : ''}
              </span>
              <span className="text-sm font-semibold">{week.skill?.name ?? week.title}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
