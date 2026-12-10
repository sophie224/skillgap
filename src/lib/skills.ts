import type { SkillImportance } from './database.types'

type CatalogSkill = { id: number; name: string; slug: string; category: string }
type DemandRow = { job_id: string; skill_id: number; required_level: number; importance: SkillImportance }

export type SkillRow = CatalogSkill & {
  level: number
  jobsAsking: number
  averageRequired: number | null
}

export function buildSkillRows(skills: CatalogSkill[], levels: Map<number, number>, demand: DemandRow[]): SkillRow[] {
  return skills
    .map((skill) => {
      const rows = demand.filter((row) => row.skill_id === skill.id)
      const average = rows.length === 0 ? null : Math.round(rows.reduce((sum, row) => sum + row.required_level, 0) / rows.length)
      return { ...skill, level: levels.get(skill.id) ?? 0, jobsAsking: rows.length, averageRequired: average }
    })
    .sort((a, b) => b.jobsAsking - a.jobsAsking || a.name.localeCompare(b.name))
}

export const CATEGORY_LABELS: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  data: 'Data',
  quality: 'Testing',
  tools: 'Tools',
  devops: 'DevOps',
  design: 'Design',
  general: 'Other',
}
