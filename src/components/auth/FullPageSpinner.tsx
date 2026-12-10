export function FullPageSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas" role="status">
      <div className="size-10 animate-spin rounded-full border-4 border-ink/15 border-t-ink" />
      <span className="sr-only">Loading</span>
    </div>
  )
}
