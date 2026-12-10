import { useState } from 'react'

type Props = {
  options: { id: number; name: string }[]
  onAdd: (skillId: number) => void
}

export function AddSkill({ options, onAdd }: Props) {
  const [selected, setSelected] = useState('')

  if (options.length === 0) return null

  return (
    <div className="flex flex-wrap items-end gap-2">
      <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm font-semibold">
        Add a skill we missed
        <select
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
          className="min-h-11 rounded-xl border border-line-strong bg-raised px-3 text-sm font-medium text-fg focus:border-you focus:outline-none"
        >
          <option value="">Choose a skill…</option>
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        disabled={!selected}
        onClick={() => {
          onAdd(Number(selected))
          setSelected('')
        }}
        className="min-h-11 rounded-xl border border-line-strong px-4 text-sm font-semibold transition-colors hover:border-you focus-visible:outline-2 focus-visible:outline-you disabled:opacity-50"
      >
        Add
      </button>
    </div>
  )
}
