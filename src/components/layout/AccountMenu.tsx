import { useEffect, useState } from 'react'
import { useAuth } from '../../auth/useAuth'
import { getProfile } from '../../lib/api'
import { signOut } from '../../lib/auth'

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => Array.from(part)[0]?.toUpperCase() ?? '')
    .join('')
}

export function AccountMenu() {
  const { user } = useAuth()
  const [profileName, setProfileName] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    getProfile()
      .then((profile) => {
        if (active) setProfileName(profile.full_name)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [user?.id])

  const metadataName = typeof user?.user_metadata?.full_name === 'string' ? user.user_metadata.full_name : ''
  const initials = initialsOf(profileName || metadataName || user?.email || '?')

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
    <div className="relative flex items-center gap-3">
      <span
        title={user?.email}
        className="flex size-11 items-center justify-center rounded-full border border-line-strong bg-raised text-sm font-bold"
      >
        {initials}
      </span>
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className="min-h-11 rounded-xl px-3 text-sm font-semibold text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-you disabled:opacity-60"
      >
        {busy ? 'Signing out…' : 'Sign out'}
      </button>
      {error && (
        <div role="alert" className="absolute top-full right-0 z-10 mt-2 flex w-72 items-start gap-2 rounded-xl border border-line bg-surface p-3 text-sm text-danger">
          <p className="flex-1">{error}</p>
          <button
            type="button"
            onClick={() => setError(null)}
            aria-label="Close message"
            className="-m-1 flex size-8 shrink-0 items-center justify-center rounded-lg text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-you"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
