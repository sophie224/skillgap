import { Link, NavLink } from 'react-router-dom'
import { Logo } from '../Logo'
import { AccountMenu } from './AccountMenu'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/skills', label: 'Skills' },
  { to: '/jobs', label: 'Jobs' },
]

export function TopBar() {
  return (
    <header className="flex flex-wrap items-center gap-4 border-b border-line px-5 py-4 md:gap-5 md:px-10">
      <Link to="/" aria-label="SkillGap home" className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-you">
        <Logo />
      </Link>

      <nav aria-label="Main" className="order-last w-full overflow-x-auto md:order-none md:w-auto">
        <div className="flex w-max gap-1 rounded-full border border-line bg-surface p-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex min-h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-you ${
                  isActive ? 'bg-fg text-canvas' : 'text-muted hover:text-fg'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <Link
        to="/analyze"
        className="hidden min-h-12 flex-1 items-center gap-3 rounded-2xl border border-line-strong bg-surface pr-2 pl-4 text-sm text-muted transition-colors hover:border-you focus-visible:outline-2 focus-visible:outline-you lg:flex"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-you" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        <span className="flex-1">Paste a job posting to analyze it…</span>
      </Link>

      <Link
        to="/analyze"
        aria-label="Analyze a job"
        className="ml-auto flex size-11 items-center justify-center rounded-full bg-you text-canvas transition-colors hover:bg-you-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-you lg:hidden"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </Link>

      <div>
        <AccountMenu />
      </div>
    </header>
  )
}
