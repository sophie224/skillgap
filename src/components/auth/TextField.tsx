import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  id: string
  label: string
}

export function TextField({ label, id, ...inputProps }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        className="min-h-12 rounded-xl border border-line-strong bg-raised px-4 text-[15px] font-medium text-fg outline-none transition-colors placeholder:text-muted focus:border-you focus:ring-2 focus:ring-you/30"
        {...inputProps}
      />
    </div>
  )
}
