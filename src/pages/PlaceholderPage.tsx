type Props = {
  title: string
  description: string
}

// Temporary page until each screen is built in a later step.
export function PlaceholderPage({ title, description }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-4xl font-extrabold tracking-tight">{title}</h1>
      <p className="text-muted">{description}</p>
    </div>
  )
}
