import { HEATMAP_WEEKS, heatLevel, heatmapCells } from '../../lib/dashboard'
import { Card } from '../Card'

const LEVEL_CLASSES = ['bg-raised', 'bg-you/25', 'bg-you/50', 'bg-you/75', 'bg-you']

type Props = {
  streak: number
  activity: Map<string, number>
  today: Date
}

export function StreakCard({ streak, activity, today }: Props) {
  const cells = heatmapCells(today, activity)
  const pastCells = cells.filter((cell) => !cell.future)
  const activeDays = pastCells.filter((cell) => cell.minutes > 0).length

  return (
    <Card title="Study streak" aside={<span className="font-mono text-sm text-you">{streak === 1 ? '1 day' : `${streak} days`}</span>}>
      <div
        className="grid grid-flow-col grid-cols-12 grid-rows-7 gap-1"
        role="img"
        aria-label={`Studied on ${activeDays} of the last ${pastCells.length} days. Current streak: ${streak} days.`}
      >
        {cells.map((cell) => (
          <div
            key={cell.key}
            title={cell.future ? undefined : `${cell.key}: ${cell.minutes} min`}
            className={`h-3.5 rounded-[3px] ${cell.future ? 'bg-transparent' : LEVEL_CLASSES[heatLevel(cell.minutes)]}`}
          />
        ))}
      </div>
      <div className="flex justify-between text-xs text-muted">
        <span>{HEATMAP_WEEKS} weeks ago</span>
        <span>Today</span>
      </div>
    </Card>
  )
}
