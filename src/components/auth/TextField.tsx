import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & {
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
        className="min-h-12 rounded-xl border border-ink/15 bg-canvas px-4 text-[15px] font-medium text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-ink focus:ring-2 focus:ring-lime"
        {...inputProps}
      />
    </div>
  )
}
