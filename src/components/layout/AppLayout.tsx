import { Outlet } from 'react-router-dom'
import { TopBar } from './TopBar'

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-5 py-8 md:px-10 md:py-9">
        <Outlet />
      </main>
    </div>
  )
}
