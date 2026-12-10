import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { RoadmapWeek } from '../../hooks/useRoadmap'
import { WeekTabs } from './WeekTabs'

const week = (n: number, done: boolean): RoadmapWeek => ({
  id: `w${n}`,
  roadmap_id: 'r',
  week_number: n,
  skill_id: n,
  title: `Week title ${n}`,
  skill: { name: `Skill ${n}` },
  tasks: [{ id: `t${n}`, week_id: `w${n}`, title: 'Task', kind: 'docs', minutes: 10, resource_url: null, position: 0, completed_at: done ? '2026-12-01' : null }],
})

describe('WeekTabs', () => {
  const weeks = [week(1, true), week(2, false), week(3, false)]

  it('marks the selected tab and done weeks, and only the selected tab is in the Tab order', () => {
    render(<WeekTabs weeks={weeks} selectedId="w2" onSelect={() => {}} />)
    const tabs = screen.getAllByRole('tab')
    expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['false', 'true', 'false'])
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([-1, 0, -1])
    expect(tabs[0].textContent).toContain('✓')
  })

  it('moves with arrow keys, Home and End, and wraps around', () => {
    const onSelect = vi.fn()
    render(<WeekTabs weeks={weeks} selectedId="w3" onSelect={onSelect} />)
    const list = screen.getByRole('tablist')
    fireEvent.keyDown(list, { key: 'ArrowRight' })
    fireEvent.keyDown(list, { key: 'ArrowLeft' })
    fireEvent.keyDown(list, { key: 'Home' })
    fireEvent.keyDown(list, { key: 'End' })
    expect(onSelect.mock.calls.map((call) => call[0])).toEqual(['w1', 'w2', 'w1', 'w3'])
  })
})
