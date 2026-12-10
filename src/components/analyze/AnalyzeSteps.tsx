const STEPS = ['Paste', 'Review skills', 'Save']

export function AnalyzeSteps({ current }: { current: number }) {
  return (
    <ol className="flex flex-wrap gap-2 text-sm font-semibold" aria-label="Progress">
      {STEPS.map((label, index) => (
        <li
          key={label}
          aria-current={index === current ? 'step' : undefined}
          className={`rounded-full px-3.5 py-2 ${index === current ? 'bg-fg text-canvas' : 'bg-raised text-muted'}`}
        >
          <span className="font-mono">{index + 1}</span> · {label}
        </li>
      ))}
    </ol>
  )
}
