import { useState } from 'react'
import { useAuth } from '../../auth/useAuth'
import { signOut } from '../../lib/auth'

export function SignOutButton() {
  const { user } = useAuth()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setBusy(true)
    setError(null)
    try {
      await signOut()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign out. Please try again.')
      setBusy(false)
    }
  }

  return (
    <div className="mt-auto flex flex-col gap-2 border-t border-ink-soft px-3 pt-5">
      <span className="truncate text-sm text-on-ink-muted" title={user?.email}>
        {user?.email}
      </span>
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className="flex min-h-11 items-center rounded-xl text-left text-[15px] font-semibold text-on-ink-muted transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-lime disabled:opacity-60"
      >
        {busy ? 'Signing out…' : 'Sign out'}
      </button>
      {error && (
        <p role="alert" className="text-sm text-lime">
          {error}
        </p>
      )}
    </div>
  )
}
