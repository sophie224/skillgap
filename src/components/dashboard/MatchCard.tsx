import { Link } from 'react-router-dom'
import { biggestGaps, estimateHours, type SkillGap } from '../../lib/dashboard'
import { Card } from '../Card'
import { GapBar } from './GapBar'

type Props = {
  score: number
  gaps: SkillGap[]
  week: { number: number; title: string } | null
}

export function MatchCard({ score, gaps, week }: Props) {
  const top = biggestGaps(gaps, 3)

  return (
    <Card
      title="Match score"
      aside={
        <span className="font-mono text-6xl leading-none font-medium tracking-tighter">
          {score}
          <span className="text-2xl text-muted">%</span>
        </span>
      }
    >
      <p className="-mt-3 text-sm text-muted">Required skills count double</p>
      <div className="h-px bg-line" />
      {top.length === 0 ? (
        <p className="text-sm text-muted">No gaps. You meet every skill this job asks for.</p>
      ) : (
        <>
          <h3 className="text-xs font-semibold tracking-wider text-muted uppercase">Gaps, biggest first</h3>
          <ul className="flex flex-col gap-4">
            {top.map((gap) => (
              <li key={gap.skill_id} className="flex flex-col gap-2">
                <div className="flex flex-wrap justify-between gap-2 text-[15px]">
                  <span className="font-semibold">
                    <Link to={`/skills/${gap.skill_id}`} className="hover:text-you focus-visible:outline-2 focus-visible:outline-you">
                      {gap.skill_name}
                    </Link>{' '}
                    <span className="text-xs font-medium text-muted">{gap.importance === 'required' ? 'required' : 'nice to have'}</span>
                  </span>
                  <span className="font-mono text-sm text-muted" title="Rough estimate of study time">
                    {gap.user_level} / {gap.required_level} · ~{estimateHours(gap.gap)}h
                  </span>
                </div>
                <GapBar have={gap.user_level} need={gap.required_level} />
              </li>
            ))}
          </ul>
        </>
      )}
      <Link
        to="/roadmap"
        className="mt-auto flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-you px-4 text-center text-[15px] font-bold text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you"
      >
        {week ? `Continue week ${week.number}: ${week.title}` : top.length > 0 ? 'Build a roadmap for these gaps' : 'Open your roadmap'}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </Link>
    </Card>
  )
}
