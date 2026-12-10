import type { DashboardData } from '../../hooks/useDashboard'

type Props = {
  firstName: string
  today: Date
  jobs: DashboardData['jobs']
  target: NonNullable<DashboardData['target']>
  onSelectJob: (jobId: string) => void
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: '2-digit', month: 'short' })

function headline(target: Props['target']) {
  const open = target.gaps.filter((gap) => gap.gap > 0).length
  if (target.gaps.length === 0) return { lead: 'No skills found yet for', job: target.title, end: '.' }
  if (open === 0) return { lead: 'You meet every skill for', job: target.title, end: '. Time to apply.' }
  if (open === 1) return { lead: 'One skill stands between you and', job: target.title, end: '.' }
  return { lead: `${open} skills stand between you and`, job: target.title, end: '.' }
}

export function DashboardHeader({ firstName, today, jobs, target, onSelectJob }: Props) {
  const text = headline(target)

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted uppercase">
          {dateFormat.format(today)}
          {firstName ? ` · Hi ${firstName}` : ''}
        </p>
        <h1 className="mt-2.5 font-display text-3xl leading-tight font-semibold tracking-tight md:text-[44px] md:leading-[1.05]">
          {text.lead} <span className="text-you">{text.job}</span>
          {text.end}
        </h1>
      </div>
      {jobs.length > 1 && (
        <label className="flex items-center gap-2.5 text-sm text-muted">
          Target job
          <select
            value={target.id}
            onChange={(event) => onSelectJob(event.target.value)}
            className="min-h-11 max-w-64 rounded-xl border border-line-strong bg-surface px-3 text-sm font-semibold text-fg focus:border-you focus:outline-none focus-visible:ring-2 focus-visible:ring-you/40"
          >
            {jobs.map((job) => (
              <option key={job.id} value={job.id}>
                {job.company ? `${job.title} · ${job.company}` : job.title}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  )
}
