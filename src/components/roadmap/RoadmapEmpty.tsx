import { Link } from 'react-router-dom'

export function RoadmapEmpty() {
  return (
    <div className="flex flex-col items-start gap-5 rounded-3xl border border-line bg-surface p-8 md:p-12">
      <h1 className="max-w-xl font-display text-2xl leading-snug font-semibold md:text-3xl">A roadmap starts with a job.</h1>
      <p className="max-w-lg text-muted">Analyze a job posting first. Then we turn its gaps into a week-by-week plan.</p>
      <Link
        to="/analyze"
        className="flex min-h-13 items-center rounded-2xl bg-you px-6 text-[15px] font-bold text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you"
      >
        Analyze a job
      </Link>
    </div>
  )
}
