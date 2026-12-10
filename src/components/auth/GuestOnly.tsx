import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth'
import { FullPageSpinner } from './FullPageSpinner'

export function GuestOnly() {
  const { user, loading } = useAuth()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/'

  if (loading) return <FullPageSpinner />
  if (user) return <Navigate to={from} replace />
  return <Outlet />
}
