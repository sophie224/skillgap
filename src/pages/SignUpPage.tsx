import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { signUp } from '../lib/auth'
import { AuthCard } from '../components/auth/AuthCard'
import { FormError } from '../components/auth/FormError'
import { SubmitButton } from '../components/auth/SubmitButton'
import { TextField } from '../components/auth/TextField'
import { usePageTitle } from '../hooks/usePageTitle'

const MIN_PASSWORD_LENGTH = 8

export function SignUpPage() {
  usePageTitle('Sign up')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sentTo, setSentTo] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const name = fullName.trim()
    if (!name) {
      setError('Please enter your name.')
      return
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`)
      return
    }
    setBusy(true)
    setError(null)
    try {
      const { needsEmailConfirmation } = await signUp(name, email, password)
      if (needsEmailConfirmation) setSentTo(email)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create the account. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const loginLink = (
    <Link to="/login" className="font-bold text-you underline underline-offset-2 hover:text-you-hover">
      Log in
    </Link>
  )

  if (sentTo) {
    return (
      <AuthCard title="Check your email" subtitle={`We sent a confirmation link to ${sentTo}. Open it to finish creating your account.`} footer={<>Already confirmed? {loginLink}</>} showDemo={false}>
        <div className="rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm font-semibold text-success">Can't find it? Look in your spam folder.</div>
      </AuthCard>
    )
  }

  return (
    <AuthCard title="Create your account" subtitle="Start tracking the skills your next job needs." footer={<>Already have an account? {loginLink}</>}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <TextField id="fullName" label="Name" autoComplete="name" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <TextField id="email" label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD_LENGTH}
          aria-describedby="password-hint"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p id="password-hint" className="-mt-2 text-xs text-muted">
          At least {MIN_PASSWORD_LENGTH} characters.
        </p>
        <FormError message={error} />
        <SubmitButton busy={busy} label="Create account" busyLabel="Creating account…" />
      </form>
    </AuthCard>
  )
}
