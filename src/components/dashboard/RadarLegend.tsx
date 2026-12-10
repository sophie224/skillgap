export function RadarLegend() {
  return (
    <span className="flex gap-4 text-sm text-muted">
      <span className="flex items-center gap-1.5">
        <span className="size-3 rounded-sm bg-you" />
        You
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-3 rounded-sm border-2 border-dashed border-need" />
        Job needs
      </span>
    </span>
  )
}
