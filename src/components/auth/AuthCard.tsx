import type { ReactNode } from 'react'
import { Logo } from '../Logo'
import { DemoButton } from './DemoButton'

type Props = {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
  showDemo?: boolean
}

export function AuthCard({ title, subtitle, children, footer, showDemo = true }: Props) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex flex-col justify-between gap-8 border-line px-6 py-8 md:w-[46%] md:border-r md:px-12 md:py-12">
        <Logo />
        <div className="hidden flex-col gap-6 md:flex">
          <p className="max-w-lg font-display text-4xl leading-tight font-semibold tracking-tight">
            Paste a job. See your gaps. <span className="text-you">Close them week by week.</span>
          </p>
          <p className="max-w-md text-muted">
            SkillGap compares your skills with real job postings and builds a learning plan around what is missing.
          </p>
          <div className="flex gap-5 text-sm text-muted">
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-sm bg-you" />
              You
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-sm border-2 border-dashed border-need" />
              What the job needs
            </span>
          </div>
        </div>
        <div className="hidden font-mono text-xs text-muted md:block">React · TypeScript · Supabase</div>
      </aside>

      <main className="flex flex-1 items-center justify-center px-5 py-10">
        <div className="flex w-full max-w-md flex-col gap-6 rounded-3xl border border-line bg-surface p-7 md:p-9">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>
            <p className="text-muted">{subtitle}</p>
          </div>
          {children}
          {showDemo && <DemoButton />}
          <div className="text-center text-sm text-muted">{footer}</div>
        </div>
      </main>
    </div>
  )
}
