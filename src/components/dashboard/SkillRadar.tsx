import type { SkillGap } from '../../lib/dashboard'
import { GapBar } from './GapBar'

const CENTER = 200
const RADIUS = 160
const RINGS = [25, 50, 75, 100]
const MAX_LABEL_LENGTH = 16

function shortLabel(name: string) {
  return name.length > MAX_LABEL_LENGTH ? `${name.slice(0, MAX_LABEL_LENGTH - 1).trimEnd()}…` : name
}

type Props = {
  skills: SkillGap[]
}

function pointAt(index: number, count: number, value: number) {
  const angle = ((-90 + (index * 360) / count) * Math.PI) / 180
  const distance = (RADIUS * value) / 100
  return { x: CENTER + distance * Math.cos(angle), y: CENTER + distance * Math.sin(angle), cos: Math.cos(angle), sin: Math.sin(angle) }
}

function polygon(count: number, valueOf: (index: number) => number) {
  return Array.from({ length: count }, (_, index) => {
    const p = pointAt(index, count, valueOf(index))
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
  }).join(' ')
}

export function SkillRadar({ skills }: Props) {
  if (skills.length < 3) {
    return (
      <ul className="flex flex-col gap-4">
        {skills.map((skill) => (
          <li key={skill.skill_id} className="flex flex-col gap-2">
            <div className="flex justify-between text-sm">
              <span className="font-semibold">{skill.skill_name}</span>
              <span className="font-mono text-muted">
                {skill.user_level} / {skill.required_level}
              </span>
            </div>
            <GapBar have={skill.user_level} need={skill.required_level} />
          </li>
        ))}
      </ul>
    )
  }

  const count = skills.length
  const summary = skills.map((s) => `${s.skill_name} ${s.user_level} of ${s.required_level}`).join(', ')

  return (
    <svg viewBox="-70 -10 540 420" className="h-[360px] w-full" role="img" aria-label={`Your level compared with the job: ${summary}`}>
      <g fill="none" className="stroke-line">
        {RINGS.map((ring) => (
          <polygon key={ring} points={polygon(count, () => ring)} />
        ))}
        {skills.map((skill, index) => {
          const p = pointAt(index, count, 100)
          return <line key={skill.skill_id} x1={CENTER} y1={CENTER} x2={p.x} y2={p.y} />
        })}
      </g>
      <polygon
        points={polygon(count, (i) => skills[i].required_level)}
        className="fill-need/12 stroke-need"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      <polygon points={polygon(count, (i) => skills[i].user_level)} className="fill-you/30 stroke-you" strokeWidth="2.5" />
      {skills.map((skill, index) => {
        const p = pointAt(index, count, skill.user_level)
        return <circle key={skill.skill_id} cx={p.x} cy={p.y} r="4" className="fill-you" />
      })}
      {skills.map((skill, index) => {
        const p = pointAt(index, count, 100)
        const anchor = p.cos > 0.3 ? 'start' : p.cos < -0.3 ? 'end' : 'middle'
        const x = CENTER + (RADIUS + 14) * p.cos
        const y = CENTER + (RADIUS + 14) * p.sin + (p.sin < -0.9 ? -4 : p.sin > 0.9 ? 16 : 5)
        return (
          <text key={skill.skill_id} x={x} y={y} textAnchor={anchor} className="fill-fg text-sm font-semibold">
            <title>{skill.skill_name}</title>
            {shortLabel(skill.skill_name)}
          </text>
        )
      })}
    </svg>
  )
}
