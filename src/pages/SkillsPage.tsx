import { Card } from '../components/Card'
import { PageError } from '../components/PageError'
import { SkillListItem } from '../components/skills/SkillListItem'
import { SkillsSkeleton } from '../components/skills/SkillsSkeleton'
import { useSkillOverview } from '../hooks/useSkillOverview'
import { buildSkillRows } from '../lib/skills'
import { usePageTitle } from '../hooks/usePageTitle'

export function SkillsPage() {
  usePageTitle('My skills')
  const { state, reload, setLevel } = useSkillOverview()

  if (state.status === 'loading') return <SkillsSkeleton />
  if (state.status === 'error') return <PageError title="Could not load your skills" message={state.message} onRetry={reload} />

  const { skills, levels, jobs, demand } = state.data
  const rows = buildSkillRows(skills, levels, demand)
  const asked = rows.filter((row) => row.jobsAsking > 0)
  const other = rows.filter((row) => row.jobsAsking === 0)

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted uppercase">My skills</p>
        <h1 className="mt-2.5 font-display text-3xl leading-tight font-semibold tracking-tight md:text-[40px]">
          Be honest: <span className="text-you">where are you today?</span>
        </h1>
        <p className="mt-3 text-muted">
          Drag each slider from 0 (never used it) to 100 (could teach it). Changes save by themselves, and your match scores use them.
        </p>
      </div>

      {asked.length > 0 && (
        <Card title="Asked for in your jobs" aside={<span className="font-mono text-sm text-muted">{asked.length} skills</span>}>
          <ul className="flex flex-col gap-2">
            {asked.map((skill) => (
              <SkillListItem key={skill.id} skill={skill} jobCount={jobs.length} onSaved={(level) => setLevel(skill.id, level)} />
            ))}
          </ul>
        </Card>
      )}

      <Card title={asked.length > 0 ? 'Other skills' : 'All skills'} aside={<span className="font-mono text-sm text-muted">{other.length} skills</span>}>
        <ul className="flex flex-col gap-2">
          {other.map((skill) => (
            <SkillListItem key={skill.id} skill={skill} jobCount={jobs.length} onSaved={(level) => setLevel(skill.id, level)} />
          ))}
        </ul>
      </Card>
    </div>
  )
}
