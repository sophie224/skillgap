import { useState } from 'react'
import { startDemo } from '../../lib/auth'
import { FormError } from './FormError'

export function DemoButton() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setBusy(true)
    setError(null)
    try {
      await startDemo()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start the demo. Please try again.')
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className="min-h-12 rounded-xl border border-line-strong text-[15px] font-semibold transition-colors hover:border-you focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you disabled:cursor-wait disabled:opacity-60"
      >
        {busy ? 'Opening the demo…' : 'Try the demo, no sign-up'}
      </button>
      <p className="text-center text-xs text-muted">A private guest account with example jobs, skills and a roadmap.</p>
      <FormError message={error} />
    </div>
  )
}
