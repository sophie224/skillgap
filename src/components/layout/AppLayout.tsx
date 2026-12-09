import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

// Sidebar on the left, the current page on the right.
// On small screens the sidebar stacks on top.
export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 py-8 md:px-10">
        <Outlet />
      </main>
    </div>
  )
}
