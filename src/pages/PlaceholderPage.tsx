type Props = {
  title: string
  description: string
}

export function PlaceholderPage({ title, description }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="font-display text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="text-muted">{description}</p>
    </div>
  )
}
