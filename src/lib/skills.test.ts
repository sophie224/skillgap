import { describe, expect, it } from 'vitest'
import { buildSkillRows } from './skills'

describe('buildSkillRows', () => {
  const skills = [
    { id: 1, name: 'React', slug: 'react', category: 'frontend' },
    { id: 2, name: 'Docker', slug: 'docker', category: 'devops' },
    { id: 3, name: 'Accessibility', slug: 'accessibility', category: 'frontend' },
  ]
  const demand = [
    { job_id: 'a', skill_id: 2, required_level: 60, importance: 'required' as const },
    { job_id: 'b', skill_id: 2, required_level: 41, importance: 'nice_to_have' as const },
    { job_id: 'a', skill_id: 1, required_level: 80, importance: 'required' as const },
  ]

  it('counts jobs, averages the required level and sorts by demand then name', () => {
    const rows = buildSkillRows(skills, new Map([[1, 70]]), demand)
    expect(rows.map((r) => r.name)).toEqual(['Docker', 'React', 'Accessibility'])
    expect(rows[0]).toMatchObject({ jobsAsking: 2, averageRequired: 51, level: 0 })
    expect(rows[1]).toMatchObject({ jobsAsking: 1, averageRequired: 80, level: 70 })
    expect(rows[2]).toMatchObject({ jobsAsking: 0, averageRequired: null })
  })
})
