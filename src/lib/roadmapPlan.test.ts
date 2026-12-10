import { describe, expect, it } from 'vitest'
import type { SkillGap } from './dashboard'
import { daysNeeded, MAX_WEEKS, planWeeks } from './roadmapPlan'
import { SKILL_TEMPLATES } from './roadmapTemplates'

const gap = (id: number, name: string, overrides: Partial<SkillGap> = {}): SkillGap => ({
  job_id: 'job',
  skill_id: id,
  skill_name: name,
  importance: 'required',
  required_level: 70,
  user_level: 20,
  gap: 50,
  ...overrides,
})

describe('planWeeks', () => {
  it('uses the template for known skills and a generic week for others', () => {
    const { weeks } = planWeeks([gap(1, 'SQL'), gap(2, 'Elixir', { gap: 10 })], new Map([[1, 'sql']]))
    expect(weeks[0].title).toBe(SKILL_TEMPLATES.sql.weekTitle)
    expect(weeks[1].title).toBe('Elixir')
    expect(weeks[1].tasks.length).toBeGreaterThan(0)
  })

  it('skips skills without a gap and orders required skills first', () => {
    const { weeks } = planWeeks(
      [gap(1, 'A', { importance: 'nice_to_have', gap: 60 }), gap(2, 'B', { gap: 0 }), gap(3, 'C', { gap: 30 })],
      new Map(),
    )
    expect(weeks.map((w) => w.skillId)).toEqual([3, 1])
  })

  it(`stops at ${MAX_WEEKS} weeks and says how many gaps were left out`, () => {
    const gaps = Array.from({ length: MAX_WEEKS + 3 }, (_, i) => gap(i + 1, `S${i}`))
    const plan = planWeeks(gaps, new Map())
    expect(plan.weeks).toHaveLength(MAX_WEEKS)
    expect(plan.leftOut).toBe(3)
  })
})

describe('daysNeeded', () => {
  it('rounds up to whole days', () => {
    expect(daysNeeded({ skillId: 1, title: 'x', tasks: [{ title: 't', kind: 'docs', minutes: 50 }] }, 25)).toBe(2)
    expect(daysNeeded({ skillId: 1, title: 'x', tasks: [{ title: 't', kind: 'docs', minutes: 51 }] }, 25)).toBe(3)
  })
})

describe('templates', () => {
  it('every template has tasks with positive minutes and https links', () => {
    for (const template of Object.values(SKILL_TEMPLATES)) {
      expect(template.tasks.length).toBeGreaterThan(0)
      for (const task of template.tasks) {
        expect(task.minutes).toBeGreaterThan(0)
        if (task.resourceUrl) expect(task.resourceUrl.startsWith('https://')).toBe(true)
      }
    }
  })
})
