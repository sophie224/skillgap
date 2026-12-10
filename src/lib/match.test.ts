import { describe, expect, it } from 'vitest'
import { isGap, matchScore, segmentPosting, type ReviewSkill } from './match'

const skill = (overrides: Partial<ReviewSkill>): ReviewSkill => ({
  skillId: 1,
  name: 'React',
  importance: 'required',
  requiredLevel: 80,
  userLevel: 80,
  ...overrides,
})

describe('matchScore', () => {
  it('is 0 when there are no skills', () => {
    expect(matchScore([])).toBe(0)
  })

  it('is 100 when every skill is met or exceeded', () => {
    expect(matchScore([skill({ userLevel: 95 }), skill({ skillId: 2, userLevel: 80 })])).toBe(100)
  })

  it('counts required skills double, like the SQL function', () => {
    const skills = [
      skill({ skillId: 1, requiredLevel: 80, userLevel: 40, importance: 'required' }),
      skill({ skillId: 2, requiredLevel: 50, userLevel: 50, importance: 'nice_to_have' }),
    ]
    expect(matchScore(skills)).toBe(Math.round((100 * (40 * 2 + 50)) / (80 * 2 + 50)))
  })
})

describe('isGap', () => {
  it('is true only when the user is below the required level', () => {
    expect(isGap(skill({ userLevel: 79 }))).toBe(true)
    expect(isGap(skill({ userLevel: 80 }))).toBe(false)
  })
})

describe('segmentPosting', () => {
  const text = 'We use React and SQL daily.'
  const react = skill({ skillId: 1, name: 'React' })
  const sql = skill({ skillId: 2, name: 'SQL', userLevel: 10 })
  const mentions = [
    { start: 7, end: 12, skillId: 1 },
    { start: 17, end: 20, skillId: 2 },
  ]

  it('splits the text into plain parts and skill parts that join back to the original', () => {
    const segments = segmentPosting(text, mentions, [react, sql])
    expect(segments.map((s) => s.text).join('')).toBe(text)
    expect(segments.filter((s) => s.skill).map((s) => s.text)).toEqual(['React', 'SQL'])
  })

  it('leaves out highlights for skills the user removed', () => {
    const segments = segmentPosting(text, mentions, [react])
    expect(segments.filter((s) => s.skill).map((s) => s.text)).toEqual(['React'])
    expect(segments.map((s) => s.text).join('')).toBe(text)
  })
})
