import type { ReviewSkill } from '../../lib/match'
import { Card } from '../Card'
import { AddSkill } from './AddSkill'
import { SkillChip } from './SkillChip'

type Props = {
  skills: ReviewSkill[]
  addable: { id: number; name: string }[]
  onToggleImportance: (skillId: number) => void
  onRemove: (skillId: number) => void
  onAdd: (skillId: number) => void
}

const GROUPS = [
  { importance: 'required', label: 'Required' },
  { importance: 'nice_to_have', label: 'Nice to have' },
] as const

export function SkillReview({ skills, addable, onToggleImportance, onRemove, onAdd }: Props) {
  return (
    <Card title="Skills in this job">
      <p className="-mt-2 text-sm text-muted">Click a skill to move it between required and nice to have.</p>
      {GROUPS.map((group) => {
        const groupSkills = skills.filter((skill) => skill.importance === group.importance)
        return (
          <div key={group.importance} className="flex flex-col gap-2.5">
            <h3 className="text-xs font-semibold tracking-wider text-muted uppercase">{group.label}</h3>
            {groupSkills.length === 0 ? (
              <p className="text-sm text-muted">None</p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {groupSkills.map((skill) => (
                  <SkillChip
                    key={skill.skillId}
                    skill={skill}
                    onToggleImportance={() => onToggleImportance(skill.skillId)}
                    onRemove={() => onRemove(skill.skillId)}
                  />
                ))}
              </ul>
            )}
          </div>
        )
      })}
      <AddSkill options={addable} onAdd={onAdd} />
    </Card>
  )
}
