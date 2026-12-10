import type { NewWeek } from './api'
import type { SkillGap } from './dashboard'
import { fallbackTemplate, SKILL_TEMPLATES } from './roadmapTemplates'

export const MAX_WEEKS = 8
export const DAILY_MINUTE_OPTIONS = [15, 25, 45, 60]

export function planWeeks(gaps: SkillGap[], slugById: Map<number, string>): { weeks: NewWeek[]; leftOut: number } {
  const open = gaps
    .filter((gap) => gap.gap > 0)
    .sort((a, b) => (a.importance === b.importance ? b.gap - a.gap : a.importance === 'required' ? -1 : 1))
  const weeks = open.slice(0, MAX_WEEKS).map((gap) => {
    const slug = slugById.get(gap.skill_id)
    const template = (slug && SKILL_TEMPLATES[slug]) || fallbackTemplate(gap.skill_name)
    return { skillId: gap.skill_id, title: template.weekTitle, tasks: template.tasks }
  })
  return { weeks, leftOut: open.length - weeks.length }
}

export function weekMinutes(week: NewWeek) {
  return week.tasks.reduce((sum, task) => sum + task.minutes, 0)
}

export function daysNeeded(week: NewWeek, dailyMinutes: number) {
  return Math.ceil(weekMinutes(week) / dailyMinutes)
}
