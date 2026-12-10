import { Link } from 'react-router-dom'
import { CATEGORY_LABELS, type SkillRow } from '../../lib/skills'
import { LevelSlider } from './LevelSlider'

type Props = {
  skill: SkillRow
  jobCount: number
  onSaved: (level: number) => void
}

export function SkillListItem({ skill, jobCount, onSaved }: Props) {
  const behind = skill.averageRequired !== null && skill.level < skill.averageRequired

  return (
    <li className="grid items-center gap-x-6 gap-y-2 rounded-2xl bg-raised px-4 py-3 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.6fr)]">
      <div className="min-w-0">
        <Link to={`/skills/${skill.id}`} className="text-[15px] font-semibold hover:text-you focus-visible:outline-2 focus-visible:outline-you">
          {skill.name}
        </Link>
        <div className="text-xs text-muted">{CATEGORY_LABELS[skill.category] ?? skill.category}</div>
      </div>
      <div className="text-sm text-muted">
        {skill.jobsAsking === 0 ? (
          'Not in your saved jobs'
        ) : (
          <>
            In <span className="font-mono text-fg">{skill.jobsAsking}</span> of <span className="font-mono text-fg">{jobCount}</span> jobs · needs{' '}
            <span className={`font-mono ${behind ? 'text-need' : 'text-fg'}`}>~{skill.averageRequired}</span>
          </>
        )}
      </div>
      <LevelSlider skillId={skill.id} skillName={skill.name} level={skill.level} onSaved={onSaved} />
    </li>
  )
}
