import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../stores/auth'

/** Redirect to /login if not authenticated */
export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <div className="loading" style={{ minHeight: '100vh' }}><div className="spinner" /></div>
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

/** Redirect to / if authenticated but not admin */
export function AdminRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <div className="loading" style={{ minHeight: '100vh' }}><div className="spinner" /></div>
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  if (user.role !== 'admin') return <Navigate to="/" replace />
  return children
}
