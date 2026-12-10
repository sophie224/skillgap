import { Link } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth'

export function DemoBanner() {
  const { user } = useAuth()
  if (!user?.is_anonymous) return null

  return (
    <div role="note" className="border-b border-line bg-raised px-5 py-2.5 text-center text-sm text-muted md:px-10">
      <span className="font-semibold text-fg">Demo account.</span> The jobs, skills and roadmap are example data, and everything you change stays in
      this guest account. Try{' '}
      <Link to="/analyze" className="font-semibold text-you hover:text-you-hover">
        analyzing a real job posting
      </Link>
      .
    </div>
  )
}
