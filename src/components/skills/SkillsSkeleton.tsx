export function SkillsSkeleton({ label = 'Loading your skills' }: { label?: string }) {
  return (
    <div className="flex animate-pulse flex-col gap-4" role="status">
      <span className="sr-only">{label}</span>
      <div className="h-12 w-72 rounded-xl bg-surface" />
      <div className="h-5 w-full max-w-xl rounded bg-surface" />
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="h-16 rounded-2xl bg-surface" />
      ))}
    </div>
  )
}
