import { NavLink } from 'react-router-dom'
import { SignOutButton } from './SignOutButton'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/skills', label: 'Skills' },
  { to: '/jobs', label: 'Saved jobs' },
]

export function Sidebar() {
  return (
    <nav className="flex w-full flex-col gap-1.5 bg-ink px-4 py-7 md:min-h-screen md:w-64 md:shrink-0">
      <div className="px-3 pb-7 text-2xl font-extrabold tracking-tight text-white">
        Skill<span className="text-lime">Gap</span>
      </div>

      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === '/'}
          className={({ isActive }) =>
            `flex min-h-11 items-center rounded-xl px-3 text-[15px] font-semibold transition-colors ${
              isActive ? 'bg-ink-soft text-lime' : 'text-on-ink-muted hover:bg-ink-soft/60 hover:text-white'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}

      <SignOutButton />
    </nav>
  )
}
