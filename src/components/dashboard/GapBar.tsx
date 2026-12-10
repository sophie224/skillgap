type Props = {
  have: number
  need: number
}

export function GapBar({ have, need }: Props) {
  return (
    <div className="relative h-2.5 overflow-hidden rounded-full bg-raised" aria-hidden="true">
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-[repeating-linear-gradient(135deg,var(--color-need)_0_4px,transparent_4px_8px)] opacity-60"
        style={{ width: `${need}%` }}
      />
      <div className="absolute inset-y-0 left-0 rounded-full bg-you" style={{ width: `${Math.min(have, 100)}%` }} />
    </div>
  )
}
