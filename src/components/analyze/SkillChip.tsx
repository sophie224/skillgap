import { isGap, type ReviewSkill } from '../../lib/match'

type Props = {
  skill: ReviewSkill
  onToggleImportance: () => void
  onRemove: () => void
}

export function SkillChip({ skill, onToggleImportance, onRemove }: Props) {
  const gap = isGap(skill)
  const other = skill.importance === 'required' ? 'nice to have' : 'required'

  return (
    <li
      className={`flex min-h-10 items-center rounded-xl border-[1.5px] text-sm font-semibold ${
        gap ? 'border-dashed border-need bg-need/15' : 'border-you bg-you/15'
      }`}
    >
      <button
        type="button"
        onClick={onToggleImportance}
        title={`Mark as ${other}`}
        aria-label={`${skill.name}, you ${skill.userLevel} of ${skill.requiredLevel}. Mark as ${other}`}
        className="flex min-h-10 items-center gap-2 rounded-l-xl pr-1.5 pl-3 focus-visible:outline-2 focus-visible:outline-you"
      >
        {skill.name}
        <span className="font-mono text-xs text-muted">
          {skill.userLevel}/{skill.requiredLevel}
        </span>
      </button>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${skill.name}`}
        className="flex size-10 items-center justify-center rounded-r-xl text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-you"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </li>
  )
}
