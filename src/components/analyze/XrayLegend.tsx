export function XrayLegend() {
  return (
    <span className="flex gap-4 text-sm text-muted">
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-4 border-b-2 border-you bg-you/20" />
        You have it
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-4 border-b-2 border-dashed border-need bg-need/20" />
        Gap
      </span>
    </span>
  )
}
