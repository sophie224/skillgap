export function FullPageSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas" role="status">
      <div className="size-10 animate-spin rounded-full border-4 border-line border-t-you" />
      <span className="sr-only">Loading</span>
    </div>
  )
}
