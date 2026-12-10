import type { Database } from './database.types'

export type SkillGap = Database['public']['Views']['job_skill_gaps']['Row']

export const HOURS_PER_LEVEL_POINT = 0.4
export const RADAR_MAX_SKILLS = 6
export const HEATMAP_WEEKS = 12

export function estimateHours(gap: number) {
  return Math.max(1, Math.round(gap * HOURS_PER_LEVEL_POINT))
}

function importanceRank(gap: SkillGap) {
  return gap.importance === 'required' ? 0 : 1
}

export function radarSkills(gaps: SkillGap[]) {
  return [...gaps]
    .sort((a, b) => importanceRank(a) - importanceRank(b) || b.required_level - a.required_level)
    .slice(0, RADAR_MAX_SKILLS)
}

export function biggestGaps(gaps: SkillGap[], count: number) {
  return gaps
    .filter((gap) => gap.gap > 0)
    .sort((a, b) => importanceRank(a) - importanceRank(b) || b.gap - a.gap)
    .slice(0, count)
}

export function dayKey(date: Date) {
  return date.toISOString().slice(0, 10)
}

export function heatmapStart(today: Date) {
  const start = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()))
  const daysSinceMonday = (start.getUTCDay() + 6) % 7
  start.setUTCDate(start.getUTCDate() - daysSinceMonday - (HEATMAP_WEEKS - 1) * 7)
  return start
}

export function heatmapCells(today: Date, minutesByDay: Map<string, number>) {
  const start = heatmapStart(today)
  const todayKey = dayKey(today)
  return Array.from({ length: HEATMAP_WEEKS * 7 }, (_, index) => {
    const day = new Date(start)
    day.setUTCDate(start.getUTCDate() + index)
    const key = dayKey(day)
    return { key, minutes: minutesByDay.get(key) ?? 0, future: key > todayKey }
  })
}

export function heatLevel(minutes: number) {
  if (minutes === 0) return 0
  if (minutes < 15) return 1
  if (minutes < 30) return 2
  if (minutes < 60) return 3
  return 4
}
