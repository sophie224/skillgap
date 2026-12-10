import { describe, expect, it } from 'vitest'
import { biggestGaps, estimateHours, HEATMAP_WEEKS, heatLevel, heatmapCells, heatmapStart, radarSkills, type SkillGap } from './dashboard'

const gap = (id: number, overrides: Partial<SkillGap>): SkillGap => ({
  job_id: 'job',
  skill_id: id,
  skill_name: `Skill ${id}`,
  importance: 'required',
  required_level: 70,
  user_level: 0,
  gap: 70,
  ...overrides,
})

describe('biggestGaps', () => {
  it('puts required skills first, then the biggest gap, and skips met skills', () => {
    const gaps = [
      gap(1, { importance: 'nice_to_have', gap: 60 }),
      gap(2, { gap: 10 }),
      gap(3, { gap: 50 }),
      gap(4, { gap: 0 }),
    ]
    expect(biggestGaps(gaps, 3).map((g) => g.skill_id)).toEqual([3, 2, 1])
  })
})

describe('radarSkills', () => {
  it('keeps at most 6 skills, required ones first', () => {
    const gaps = Array.from({ length: 9 }, (_, i) => gap(i + 1, { importance: i < 3 ? 'nice_to_have' : 'required' }))
    const picked = radarSkills(gaps)
    expect(picked).toHaveLength(6)
    expect(picked.every((g) => g.importance === 'required')).toBe(true)
  })
})

describe('estimateHours', () => {
  it('never returns less than one hour', () => {
    expect(estimateHours(1)).toBe(1)
    expect(estimateHours(50)).toBe(20)
  })
})

describe('heatmap', () => {
  const wednesday = new Date(Date.UTC(2026, 11, 9, 15))

  it('starts on a Monday', () => {
    expect(heatmapStart(wednesday).getUTCDay()).toBe(1)
  })

  it('has 7 days per week, marks future days and fills minutes by day', () => {
    const cells = heatmapCells(wednesday, new Map([['2026-12-08', 40]]))
    expect(cells).toHaveLength(HEATMAP_WEEKS * 7)
    expect(cells.find((c) => c.key === '2026-12-08')?.minutes).toBe(40)
    expect(cells.filter((c) => c.future).map((c) => c.key)).toEqual(['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'])
  })

  it('maps minutes to 5 levels', () => {
    expect([0, 10, 20, 45, 90].map(heatLevel)).toEqual([0, 1, 2, 3, 4])
  })
})
