import type { SkillImportance } from './database.types'

export type ReviewSkill = {
  skillId: number
  name: string
  importance: SkillImportance
  requiredLevel: number
  userLevel: number
}

export function weightOf(importance: SkillImportance) {
  return importance === 'required' ? 2 : 1
}

export function matchScore(skills: ReviewSkill[]) {
  const total = skills.reduce((sum, s) => sum + s.requiredLevel * weightOf(s.importance), 0)
  if (total === 0) return 0
  const reached = skills.reduce((sum, s) => sum + Math.min(s.userLevel, s.requiredLevel) * weightOf(s.importance), 0)
  return Math.round((100 * reached) / total)
}

export function isGap(skill: ReviewSkill) {
  return skill.userLevel < skill.requiredLevel
}

export type Segment = { text: string; skill: ReviewSkill | null }

export function segmentPosting(text: string, mentions: { start: number; end: number; skillId: number }[], skills: ReviewSkill[]) {
  const byId = new Map(skills.map((skill) => [skill.skillId, skill]))
  const segments: Segment[] = []
  let cursor = 0
  for (const mention of [...mentions].sort((a, b) => a.start - b.start)) {
    const skill = byId.get(mention.skillId)
    if (!skill || mention.start < cursor) continue
    if (mention.start > cursor) segments.push({ text: text.slice(cursor, mention.start), skill: null })
    segments.push({ text: text.slice(mention.start, mention.end), skill })
    cursor = mention.end
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), skill: null })
  return segments
}
