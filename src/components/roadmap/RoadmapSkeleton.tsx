export function RoadmapSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-6" role="status">
      <span className="sr-only">Loading your roadmap</span>
      <div className="h-4 w-56 rounded bg-surface" />
      <div className="h-12 w-full max-w-2xl rounded-xl bg-surface" />
      <div className="h-2.5 w-full rounded-full bg-surface" />
      <div className="flex gap-2">
        <div className="h-14 w-36 rounded-2xl bg-surface" />
        <div className="h-14 w-36 rounded-2xl bg-surface" />
        <div className="h-14 w-36 rounded-2xl bg-surface" />
      </div>
      <div className="h-80 rounded-3xl bg-surface" />
    </div>
  )
}
