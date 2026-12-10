import { useCallback, useEffect, useState } from 'react'
import { getSkillOverview } from '../lib/api'

type Overview = Awaited<ReturnType<typeof getSkillOverview>>
type State = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; data: Overview }

export function useSkillOverview() {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<{ key: number; state: State } | null>(null)

  useEffect(() => {
    let active = true
    getSkillOverview()
      .then((data) => {
        if (active) setResult({ key: attempt, state: { status: 'ready', data } })
      })
      .catch((err: unknown) => {
        if (active) setResult({ key: attempt, state: { status: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' } })
      })
    return () => {
      active = false
    }
  }, [attempt])

  const state: State = result && result.key === attempt ? result.state : { status: 'loading' }
  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  const setLevel = useCallback((skillId: number, level: number) => {
    setResult((current) => {
      if (!current || current.state.status !== 'ready') return current
      const levels = new Map(current.state.data.levels).set(skillId, level)
      return { ...current, state: { status: 'ready', data: { ...current.state.data, levels } } }
    })
  }, [])

  return { state, reload, setLevel }
}
