import { Link } from 'react-router-dom'
import type { DashboardData } from '../../hooks/useDashboard'
import { Card } from '../Card'

type Props = {
  jobs: DashboardData['savedJobs']
  targetId: string | null
}

export function SavedJobsCard({ jobs, targetId }: Props) {
  return (
    <Card
      title="Saved jobs"
      aside={
        <Link to="/jobs" className="text-sm font-semibold text-you hover:text-you-hover">
          See all
        </Link>
      }
    >
      <ul className="flex flex-col gap-1">
        {jobs.map((job) => (
          <li key={job.id}>
            <Link
              to={`/?job=${job.id}`}
              aria-current={job.id === targetId ? 'true' : undefined}
              className={`-mx-3 flex min-h-13 items-center gap-4 rounded-xl px-3 transition-colors hover:bg-raised focus-visible:outline-2 focus-visible:outline-you ${
                job.id === targetId ? 'bg-raised' : ''
              }`}
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{job.title}</span>
                <span className="mt-0.5 block truncate text-xs text-muted">
                  {job.company ? `${job.company} · ` : ''}
                  <span className="font-mono">{job.gapCount}</span> {job.gapCount === 1 ? 'gap' : 'gaps'}
                </span>
              </span>
              <span className="h-2 w-20 overflow-hidden rounded-full bg-canvas" aria-hidden="true">
                <span className="block h-full rounded-full bg-need" style={{ width: `${job.score}%` }} />
              </span>
              <span className="w-11 text-right font-mono text-sm font-bold">{job.score}%</span>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  )
}
