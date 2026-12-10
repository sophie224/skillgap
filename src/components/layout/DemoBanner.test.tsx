import { render, screen } from '@testing-library/react'
import type { User } from '@supabase/supabase-js'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AuthContext } from '../../auth/AuthContext'
import { DemoBanner } from './DemoBanner'

function renderFor(user: Partial<User> | null) {
  return render(
    <AuthContext.Provider value={{ session: null, user: user as User | null, loading: false }}>
      <MemoryRouter>
        <DemoBanner />
      </MemoryRouter>
    </AuthContext.Provider>,
  )
}

describe('DemoBanner', () => {
  it('shows for a guest demo account', () => {
    renderFor({ id: 'guest', is_anonymous: true })
    expect(screen.getByRole('note').textContent).toContain('Demo account.')
  })

  it('stays hidden for a normal account', () => {
    renderFor({ id: 'real', is_anonymous: false })
    expect(screen.queryByRole('note')).toBeNull()
  })
})
