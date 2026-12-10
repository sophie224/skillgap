import { useEffect, useState } from 'react'
import { getJobSkillGaps, listSkills, type NewWeek } from '../../lib/api'
import { DAILY_MINUTE_OPTIONS, daysNeeded, planWeeks } from '../../lib/roadmapPlan'
import { FormError } from '../auth/FormError'
import { Card } from '../Card'

type Job = { id: string; title: string; company: string | null }

type Props = {
  jobs: Job[]
  defaultJobId: string | null
  replacing: boolean
  onCreate: (input: { title: string; jobId: string; dailyMinutes: number; weeks: NewWeek[] }) => Promise<void>
  onCancel?: () => void
}

type Preview = { jobId: string; weeks: NewWeek[]; leftOut: number } | { jobId: string; error: string }

export function RoadmapBuilder({ jobs, defaultJobId, replacing, onCreate, onCancel }: Props) {
  const [jobId, setJobId] = useState(defaultJobId ?? jobs[0]?.id ?? '')
  const [dailyMinutes, setDailyMinutes] = useState(25)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    if (!jobId) return
    let active = true
    Promise.all([getJobSkillGaps(jobId), listSkills()])
      .then(([gaps, skills]) => {
        if (active) setPreview({ jobId, ...planWeeks(gaps, new Map(skills.map((skill) => [skill.id, skill.slug]))) })
      })
      .catch((err: unknown) => {
        if (active) setPreview({ jobId, error: err instanceof Error ? err.message : 'Could not load the gaps.' })
      })
    return () => {
      active = false
    }
  }, [jobId])

  const job = jobs.find((j) => j.id === jobId)
  const current = preview && preview.jobId === jobId ? preview : null
  const weeks = current && 'weeks' in current ? current.weeks : null

  async function handleCreate() {
    if (!job || !weeks || weeks.length === 0) return
    setSaving(true)
    setSaveError(null)
    try {
      await onCreate({ title: job.company ? `${job.title} at ${job.company}` : job.title, jobId: job.id, dailyMinutes, weeks })
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Could not create the roadmap.')
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted uppercase">New roadmap</p>
        <h1 className="mt-2.5 font-display text-3xl leading-tight font-semibold tracking-tight md:text-[40px]">
          Turn your gaps into a <span className="text-you">week-by-week plan</span>.
        </h1>
        <p className="mt-3 text-muted">One week per gap, required skills first. Each week has short tasks with free resources.</p>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <Card title="Your plan">
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Job
            <select
              value={jobId}
              onChange={(event) => setJobId(event.target.value)}
              className="min-h-12 rounded-xl border border-line-strong bg-raised px-3 text-[15px] font-medium text-fg focus:border-you focus:outline-none"
            >
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.company ? `${j.title} · ${j.company}` : j.title}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1.5 text-sm font-semibold">Time per day</legend>
            <div className="flex flex-wrap gap-2">
              {DAILY_MINUTE_OPTIONS.map((minutes) => (
                <label
                  key={minutes}
                  className={`flex min-h-11 cursor-pointer items-center rounded-xl border px-4 font-mono text-sm font-semibold has-focus-visible:outline-2 has-focus-visible:outline-you ${
                    dailyMinutes === minutes ? 'border-you bg-you/15 text-fg' : 'border-line-strong text-muted hover:text-fg'
                  }`}
                >
                  <input
                    type="radio"
                    name="daily-minutes"
                    value={minutes}
                    checked={dailyMinutes === minutes}
                    onChange={() => setDailyMinutes(minutes)}
                    className="sr-only"
                  />
                  {minutes} min
                </label>
              ))}
            </div>
          </fieldset>
          <FormError message={saveError} />
          <button
            type="button"
            onClick={handleCreate}
            disabled={saving || !weeks || weeks.length === 0}
            className="min-h-13 rounded-2xl bg-you px-5 text-[15px] font-bold text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Creating…' : replacing ? 'Replace my roadmap' : 'Create my roadmap'}
          </button>
          {replacing && <p className="text-xs text-muted">Your current roadmap will be archived, not deleted.</p>}
          {onCancel && (
            <button type="button" onClick={onCancel} className="min-h-11 rounded-xl text-sm font-semibold text-muted hover:text-fg">
              Cancel
            </button>
          )}
        </Card>

        <Card title="Preview" aside={weeks ? <span className="font-mono text-sm text-muted">{weeks.length} weeks</span> : null}>
          {!current ? (
            <div className="flex animate-pulse flex-col gap-3" role="status">
              <span className="sr-only">Loading the gaps</span>
              <div className="h-16 rounded-2xl bg-raised" />
              <div className="h-16 rounded-2xl bg-raised" />
              <div className="h-16 rounded-2xl bg-raised" />
            </div>
          ) : 'error' in current ? (
            <FormError message={current.error} />
          ) : current.weeks.length === 0 ? (
            <p className="text-sm text-muted">No gaps for this job. You already meet every skill it asks for.</p>
          ) : (
            <ol className="flex flex-col gap-2">
              {current.weeks.map((week, index) => (
                <li key={`${week.skillId}-${index}`} className="flex items-center gap-4 rounded-2xl bg-raised px-4 py-3">
                  <span className="font-mono text-xs text-muted">W{index + 1}</span>
                  <span className="min-w-0 flex-1 text-[15px] font-semibold">{week.title}</span>
                  <span className="font-mono text-xs text-muted">
                    {week.tasks.length} tasks · ~{daysNeeded(week, dailyMinutes)} days
                  </span>
                </li>
              ))}
            </ol>
          )}
          {current && 'leftOut' in current && current.leftOut > 0 && (
            <p className="text-sm text-muted">
              <span className="font-mono">{current.leftOut}</span> more {current.leftOut === 1 ? 'gap' : 'gaps'} can go in a later roadmap.
            </p>
          )}
        </Card>
      </div>
    </div>
  )
}
