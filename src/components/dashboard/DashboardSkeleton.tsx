export function DashboardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-6" role="status">
      <span className="sr-only">Loading your dashboard</span>
      <div className="h-4 w-48 rounded bg-surface" />
      <div className="h-12 w-full max-w-2xl rounded-xl bg-surface" />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="h-[440px] rounded-3xl bg-surface" />
        <div className="h-[440px] rounded-3xl bg-surface" />
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <div className="h-64 rounded-3xl bg-surface" />
        <div className="h-64 rounded-3xl bg-surface" />
        <div className="h-64 rounded-3xl bg-surface" />
      </div>
    </div>
  )
}
