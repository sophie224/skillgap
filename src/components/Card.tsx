import type { ReactNode } from 'react'

type Props = {
  title: ReactNode
  aside?: ReactNode
  children: ReactNode
  className?: string
}

export function Card({ title, aside, children, className = '' }: Props) {
  return (
    <section className={`flex min-w-0 flex-col gap-4 rounded-3xl border border-line bg-surface p-6 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-base font-bold">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}
