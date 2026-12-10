import type { ReactNode } from 'react'

type Props = {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

export function AuthCard({ title, subtitle, children, footer }: Props) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex flex-col justify-between gap-8 bg-ink px-6 py-8 text-white md:w-[44%] md:px-12 md:py-12">
        <div className="text-2xl font-extrabold tracking-tight">
          Skill<span className="text-lime">Gap</span>
        </div>
        <div className="hidden flex-col gap-4 md:flex">
          <p className="max-w-md text-4xl leading-tight font-extrabold tracking-tight">
            Paste a job. See your gaps. <span className="text-lime">Close them week by week.</span>
          </p>
          <p className="max-w-sm text-on-ink-muted">
            SkillGap compares your skills with real job postings and builds a learning plan around the gaps.
          </p>
        </div>
        <div className="hidden text-sm text-on-ink-muted md:block">Built with React and Supabase</div>
      </aside>

      <main className="flex flex-1 items-center justify-center px-5 py-10">
        <div className="flex w-full max-w-md flex-col gap-6 rounded-3xl bg-white p-7 md:p-9">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
            <p className="text-muted">{subtitle}</p>
          </div>
          {children}
          <div className="text-center text-sm text-muted">{footer}</div>
        </div>
      </main>
    </div>
  )
}
