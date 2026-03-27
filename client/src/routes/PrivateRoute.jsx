import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Redirects unauthenticated users to /login.
 * Redirects authenticated but non-subscribed users to /subscription.
 */
export default function PrivateRoute() {
  const { user, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>
  if (!user) return <Navigate to="/login" replace />
  if (!user.isSubscribed) return <Navigate to="/subscription" replace />
  return <Outlet />
}
