import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Card } from '../components/Card'
import { GapBar } from '../components/dashboard/GapBar'
import { PageError } from '../components/PageError'
import { LevelSlider } from '../components/skills/LevelSlider'
import { SkillsSkeleton } from '../components/skills/SkillsSkeleton'
import { useSkillOverview } from '../hooks/useSkillOverview'
import { fallbackTemplate, SKILL_TEMPLATES } from '../lib/roadmapTemplates'
import { CATEGORY_LABELS } from '../lib/skills'
import { usePageTitle } from '../hooks/usePageTitle'

export function SkillDetailPage() {
  const { skillId } = useParams()
  const { state, reload, setLevel } = useSkillOverview()
  const loadedSkill = state.status === 'ready' ? state.data.skills.find((s) => String(s.id) === skillId) : undefined
  usePageTitle(loadedSkill?.name ?? 'Skill')
  const [live, setLive] = useState<{ skillId: number; level: number } | null>(null)

  if (state.status === 'loading') return <SkillsSkeleton />
  if (state.status === 'error') return <PageError title="Could not load this skill" message={state.message} onRetry={reload} />

  const { skills, levels, jobs, demand } = state.data
  const skill = skills.find((s) => String(s.id) === skillId)

  if (!skill) {
    return (
      <div className="flex flex-col items-start gap-4">
        <h1 className="font-display text-3xl font-semibold">Skill not found</h1>
        <Link to="/skills" className="font-semibold text-you hover:text-you-hover">
          Back to my skills
        </Link>
      </div>
    )
  }

  const level = levels.get(skill.id) ?? 0
  const shownLevel = live && live.skillId === skill.id ? live.level : level
  const asking = demand
    .filter((row) => row.skill_id === skill.id)
    .map((row) => ({ ...row, job: jobs.find((job) => job.id === row.job_id) }))
    .sort((a, b) => b.required_level - a.required_level)
  const template = SKILL_TEMPLATES[skill.slug] ?? fallbackTemplate(skill.name)
  const resources = template.tasks.filter((task) => task.resourceUrl)

  return (
    <div className="flex flex-col gap-6">
      <Link to="/skills" className="flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-muted hover:text-fg">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        My skills
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-sm text-muted uppercase">{CATEGORY_LABELS[skill.category] ?? skill.category}</p>
          <h1 className="mt-2.5 font-display text-3xl leading-tight font-semibold tracking-tight md:text-[44px]">{skill.name}</h1>
        </div>
        <div className="text-right">
          <div className="font-mono text-6xl leading-none font-medium tracking-tighter">
            {shownLevel}
            <span className="text-2xl text-muted">/100</span>
          </div>
          <div className="mt-1 text-sm text-muted">your level</div>
        </div>
      </div>

      <Card title="Update your level">
        <LevelSlider
          key={skill.id}
          skillId={skill.id}
          skillName={skill.name}
          level={level}
          onSaved={(next) => setLevel(skill.id, next)}
          onValueChange={(next) => setLive({ skillId: skill.id, level: next })}
        />
      </Card>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title="Jobs that ask for it" aside={<span className="font-mono text-sm text-muted">{asking.length} of {jobs.length}</span>}>
          {asking.length === 0 ? (
            <p className="text-sm text-muted">None of your saved jobs ask for {skill.name}.</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {asking.map((row) => (
                <li key={row.job_id} className="flex flex-col gap-2">
                  <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <Link to={`/?job=${row.job_id}`} className="font-semibold hover:text-you">
                      {row.job?.title ?? 'Job'}
                      {row.job?.company ? <span className="font-normal text-muted"> · {row.job.company}</span> : null}
                    </Link>
                    <span className="font-mono text-muted">
                      {level} / {row.required_level} · {row.importance === 'required' ? 'required' : 'nice to have'}
                    </span>
                  </div>
                  <GapBar have={level} need={row.required_level} />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Where to learn it">
          {resources.length === 0 ? (
            <p className="text-sm text-muted">Start with the official {skill.name} documentation and build something small.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {resources.map((task) => (
                <li key={task.title}>
                  <a
                    href={task.resourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-12 items-center justify-between gap-3 rounded-2xl bg-raised px-4 text-sm font-semibold transition-colors hover:text-you focus-visible:outline-2 focus-visible:outline-you"
                  >
                    {task.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  )
}
