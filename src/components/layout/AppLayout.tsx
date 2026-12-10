import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { DemoBanner } from './DemoBanner'
import { PageSpinner } from './PageSpinner'
import { TopBar } from './TopBar'

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-xl bg-you px-4 py-3 font-bold text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <TopBar />
      <DemoBanner />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[1360px] flex-1 px-5 py-8 focus:outline-none md:px-10 md:py-9">
        <Suspense fallback={<PageSpinner />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}
