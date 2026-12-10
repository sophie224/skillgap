type Props = {
  busy: boolean
  label: string
  busyLabel: string
}

export function SubmitButton({ busy, label, busyLabel }: Props) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="min-h-12 rounded-xl bg-lime text-[15px] font-extrabold text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-wait disabled:opacity-60"
    >
      {busy ? busyLabel : label}
    </button>
  )
}
