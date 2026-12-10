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
      className="min-h-12 rounded-xl bg-you text-[15px] font-bold text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you disabled:cursor-wait disabled:opacity-60"
    >
      {busy ? busyLabel : label}
    </button>
  )
}
