export function PageError({ title, message, onRetry }: { title: string; message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-3xl border border-line bg-surface p-10 text-center">
      <h1 className="font-display text-2xl font-semibold">{title}</h1>
      <p className="text-sm text-muted">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="min-h-11 rounded-xl bg-you px-5 text-sm font-bold text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you"
      >
        Try again
      </button>
    </div>
  )
}
