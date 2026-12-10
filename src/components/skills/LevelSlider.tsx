import { useEffect, useRef, useState } from 'react'
import { setMySkillLevel } from '../../lib/api'

const SAVE_DELAY_MS = 600

type Status = 'idle' | 'saving' | 'saved' | 'error'

type Props = {
  skillId: number
  skillName: string
  level: number
  onSaved: (level: number) => void
  onValueChange?: (level: number) => void
}

const STATUS_TEXT: Record<Status, string> = { idle: '', saving: 'Saving…', saved: 'Saved', error: 'Not saved, try again' }

export function LevelSlider({ skillId, skillName, level, onSaved, onValueChange }: Props) {
  const [value, setValue] = useState(level)
  const [status, setStatus] = useState<Status>('idle')
  const timer = useRef<number | undefined>(undefined)
  const latest = useRef(0)
  const pending = useRef<{ skillId: number; level: number; onSaved: (level: number) => void } | null>(null)

  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
      const unsaved = pending.current
      if (unsaved) setMySkillLevel(unsaved.skillId, unsaved.level).then(() => unsaved.onSaved(unsaved.level), () => undefined)
    },
    [],
  )

  function handleChange(next: number) {
    setValue(next)
    onValueChange?.(next)
    setStatus('idle')
    pending.current = { skillId, level: next, onSaved }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(async () => {
      pending.current = null
      const request = ++latest.current
      setStatus('saving')
      try {
        await setMySkillLevel(skillId, next)
        if (request !== latest.current) return
        setStatus('saved')
        onSaved(next)
      } catch {
        if (request === latest.current) setStatus('error')
      }
    }, SAVE_DELAY_MS)
  }

  return (
    <div className="flex min-w-0 items-center gap-3">
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={value}
        aria-label={`Your level in ${skillName}`}
        aria-valuetext={`${value} of 100`}
        onChange={(event) => handleChange(Number(event.target.value))}
        className="h-11 min-w-0 flex-1 cursor-pointer accent-you"
      />
      <span className="w-9 text-right font-mono text-sm font-bold">{value}</span>
      <span
        aria-live="polite"
        className={`w-24 text-xs ${status === 'error' ? 'text-danger' : status === 'saved' ? 'text-success' : 'text-muted'}`}
      >
        {STATUS_TEXT[status]}
      </span>
    </div>
  )
}
