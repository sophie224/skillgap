import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { signIn } from '../lib/auth'
import { AuthCard } from '../components/auth/AuthCard'
import { FormError } from '../components/auth/FormError'
import { SubmitButton } from '../components/auth/SubmitButton'
import { TextField } from '../components/auth/TextField'
import { usePageTitle } from '../hooks/usePageTitle'

export function LoginPage() {
  usePageTitle('Log in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await signIn(email, password)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not log in. Please try again.')
      setBusy(false)
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to see your skill gaps and today's plan."
      footer={
        <>
          New here?{' '}
          <Link to="/signup" className="font-bold text-you underline underline-offset-2 hover:text-you-hover">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <TextField id="email" label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField id="password" label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <FormError message={error} />
        <SubmitButton busy={busy} label="Log in" busyLabel="Logging in…" />
      </form>
    </AuthCard>
  )
}
