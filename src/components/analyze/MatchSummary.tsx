import { isGap, matchScore, type ReviewSkill } from '../../lib/match'
import { Card } from '../Card'

export function MatchSummary({ skills }: { skills: ReviewSkill[] }) {
  const gaps = skills.filter(isGap).length
  const have = skills.length - gaps

  return (
    <Card
      title="Your match"
      aside={
        <span className="font-mono text-6xl leading-none font-medium tracking-tighter">
          {matchScore(skills)}
          <span className="text-2xl text-muted">%</span>
        </span>
      }
    >
      <p className="-mt-3 text-sm text-muted">
        <span className="font-mono">{skills.length}</span> skills found · <span className="font-mono">{gaps}</span> {gaps === 1 ? 'gap' : 'gaps'}
      </p>
      <div className="flex h-3 gap-[3px] overflow-hidden rounded-full" role="img" aria-label={`${have} skills you have, ${gaps} gaps`}>
        {have > 0 && <div className="bg-you" style={{ flex: have }} />}
        {gaps > 0 && <div className="bg-[repeating-linear-gradient(135deg,var(--color-need)_0_4px,transparent_4px_8px)]" style={{ flex: gaps }} />}
        {skills.length === 0 && <div className="flex-1 bg-raised" />}
      </div>
    </Card>
  )
}
