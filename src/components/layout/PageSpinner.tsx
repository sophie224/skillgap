export function PageSpinner() {
  return (
    <div className="flex justify-center py-24" role="status">
      <span className="size-8 animate-spin rounded-full border-2 border-line-strong border-t-you" />
      <span className="sr-only">Loading</span>
    </div>
  )
}
