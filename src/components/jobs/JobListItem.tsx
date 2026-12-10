import { useState } from 'react'
import { Link } from 'react-router-dom'

export type JobSummary = {
  id: string
  title: string
  company: string | null
  url: string | null
  created_at: string
  score: number
  gapCount: number
}

type Props = {
  job: JobSummary
  onDelete: () => Promise<void>
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

export function JobListItem({ job, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleDelete() {
    setDeleting(true)
    setError(null)
    try {
      await onDelete()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete the job.')
      setDeleting(false)
    }
  }

  return (
    <li className="flex flex-col gap-3 rounded-2xl bg-raised px-4 py-4 md:px-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="min-w-0 flex-[1_1_240px]">
          <Link to={`/?job=${job.id}`} className="text-[15px] font-semibold hover:text-you focus-visible:outline-2 focus-visible:outline-you">
            {job.title}
          </Link>
          <div className="mt-0.5 text-xs text-muted">
            {job.company ? `${job.company} · ` : ''}
            saved <span className="font-mono">{dateFormat.format(new Date(job.created_at))}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="h-2 w-24 overflow-hidden rounded-full bg-canvas" aria-hidden="true">
            <span className="block h-full rounded-full bg-you" style={{ width: `${job.score}%` }} />
          </span>
          <span className="w-11 text-right font-mono text-sm font-bold">{job.score}%</span>
          <span className="w-16 text-xs text-muted">
            <span className="font-mono">{job.gapCount}</span> {job.gapCount === 1 ? 'gap' : 'gaps'}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {job.url && (
            <a
              href={job.url}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-you"
            >
              Posting<span className="sr-only"> for {job.title} (opens in a new tab)</span>
            </a>
          )}
          {!confirming && (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-muted hover:text-danger focus-visible:outline-2 focus-visible:outline-you"
            >
              Delete<span className="sr-only"> {job.title}</span>
            </button>
          )}
        </div>
      </div>
      {confirming && (
        <div role="alertdialog" aria-label={`Delete ${job.title}?`} className="flex flex-wrap items-center gap-3 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm">
          <span className="flex-1">Delete this job and its skills? A roadmap made for it stays, without the link to the job.</span>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            disabled={deleting}
            autoFocus
            className="min-h-10 rounded-lg px-3 font-semibold text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-you"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="min-h-10 rounded-lg bg-danger px-3 font-bold text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger disabled:opacity-60"
          >
            {deleting ? 'Deleting…' : 'Delete job'}
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </li>
  )
}
