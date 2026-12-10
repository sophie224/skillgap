import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { ReviewSkill } from '../../lib/match'
import { SkillReview } from './SkillReview'

const skills: ReviewSkill[] = [
  { skillId: 1, name: 'React', importance: 'required', requiredLevel: 70, userLevel: 85 },
  { skillId: 2, name: 'Docker', importance: 'nice_to_have', requiredLevel: 50, userLevel: 20 },
]

function setup() {
  const handlers = { onToggleImportance: vi.fn(), onRemove: vi.fn(), onAdd: vi.fn() }
  render(<SkillReview skills={skills} addable={[{ id: 3, name: 'SQL' }]} {...handlers} />)
  return handlers
}

describe('SkillReview', () => {
  it('puts each skill in its group', () => {
    setup()
    const required = screen.getByRole('heading', { name: 'Required' }).parentElement!
    const nice = screen.getByRole('heading', { name: 'Nice to have' }).parentElement!
    expect(within(required).getByText('React')).toBeTruthy()
    expect(within(nice).getByText('Docker')).toBeTruthy()
  })

  it('toggles importance and removes a skill', () => {
    const handlers = setup()
    fireEvent.click(screen.getByRole('button', { name: /React, you 85 of 70\. Mark as nice to have/ }))
    expect(handlers.onToggleImportance).toHaveBeenCalledWith(1)
    fireEvent.click(screen.getByRole('button', { name: 'Remove Docker' }))
    expect(handlers.onRemove).toHaveBeenCalledWith(2)
  })

  it('adds a missed skill and only enables Add after choosing one', () => {
    const handlers = setup()
    const add = screen.getByRole('button', { name: 'Add' }) as HTMLButtonElement
    expect(add.disabled).toBe(true)
    fireEvent.change(screen.getByLabelText('Add a skill we missed'), { target: { value: '3' } })
    fireEvent.click(add)
    expect(handlers.onAdd).toHaveBeenCalledWith(3)
  })
})
