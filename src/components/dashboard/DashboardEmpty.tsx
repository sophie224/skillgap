import { Link } from 'react-router-dom'
import { Logo } from '../Logo'

export function DashboardEmpty({ firstName }: { firstName: string }) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-3xl font-semibold tracking-tight md:text-[44px]">
        {firstName ? `Welcome, ${firstName}.` : 'Welcome.'}
      </h1>
      <div className="flex flex-col items-start gap-5 rounded-3xl border border-line bg-surface p-8 md:p-12">
        <Logo />
        <h2 className="max-w-xl font-display text-2xl leading-snug font-semibold">
          Paste your first job posting. We will find the skills it needs and show your gaps.
        </h2>
        <p className="max-w-lg text-muted">
          Your skill shape, match score, weekly plan and streak all appear here once you have saved a job.
        </p>
        <Link
          to="/analyze"
          className="flex min-h-13 items-center rounded-2xl bg-you px-6 text-[15px] font-bold text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you"
        >
          Analyze your first job
        </Link>
      </div>
    </div>
  )
}
