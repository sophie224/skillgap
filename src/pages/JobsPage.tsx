import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { JobListItem, type JobSummary } from '../components/jobs/JobListItem'
import { PageError } from '../components/PageError'
import { SkillsSkeleton } from '../components/skills/SkillsSkeleton'
import { deleteJob, getJobsWithScores } from '../lib/api'
import { usePageTitle } from '../hooks/usePageTitle'

type State = { key: number; status: 'error'; message: string } | { key: number; status: 'ready'; jobs: JobSummary[] }

export function JobsPage() {
  usePageTitle('Jobs')
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<State | null>(null)

  useEffect(() => {
    let active = true
    getJobsWithScores()
      .then((jobs) => {
        if (active) setResult({ key: attempt, status: 'ready', jobs })
      })
      .catch((err: unknown) => {
        if (active) setResult({ key: attempt, status: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' })
      })
    return () => {
      active = false
    }
  }, [attempt])

  if (!result || result.key !== attempt) return <SkillsSkeleton label="Loading your jobs" />
  if (result.status === 'error') return <PageError title="Could not load your jobs" message={result.message} onRetry={() => setAttempt((n) => n + 1)} />

  const { jobs } = result

  async function remove(jobId: string) {
    await deleteJob(jobId)
    setResult((current) => (current && current.status === 'ready' ? { ...current, jobs: current.jobs.filter((job) => job.id !== jobId) } : current))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="font-mono text-sm text-muted uppercase">Jobs</p>
          <h1 className="mt-2.5 font-display text-3xl leading-tight font-semibold tracking-tight md:text-[40px]">
            {jobs.length === 0 ? 'No saved jobs yet' : 'Jobs you saved'}
          </h1>
        </div>
        <Link
          to="/analyze"
          className="flex min-h-12 items-center rounded-2xl bg-you px-5 text-[15px] font-bold text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you"
        >
          Analyze a job
        </Link>
      </div>

      {jobs.length === 0 ? (
        <p className="max-w-lg text-muted">Paste a job posting and SkillGap shows your match, your gaps and a plan to close them.</p>
      ) : (
        <Card title="Best match first" aside={<span className="font-mono text-sm text-muted">{jobs.length} jobs</span>}>
          <ul className="flex flex-col gap-2">
            {[...jobs]
              .sort((a, b) => b.score - a.score)
              .map((job) => (
                <JobListItem key={job.id} job={job} onDelete={() => remove(job.id)} />
              ))}
          </ul>
        </Card>
      )}
    </div>
  )
}
