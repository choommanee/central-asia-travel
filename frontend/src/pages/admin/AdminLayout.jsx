import { NavLink, Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../../stores/auth'

export default function AdminLayout() {
  const { user, loading } = useAuth()

  if (loading) return <div className="loading"><div className="spinner" /></div>

  // Must be logged in with admin role
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'admin') return <Navigate to="/" replace />

  const links = [
    { to: '/admin', label: '📊 Analytics', end: true },
    { to: '/admin/revenue', label: '💰 Revenue' },
    { to: '/admin/deals', label: '🤖 Deal Pipeline' },
    { to: '/admin/emails', label: '✉️ Email Manager' },
    { to: '/admin/listings', label: '📋 Listings' },
    { to: '/admin/suppliers', label: '🏢 Suppliers' },
    { to: '/admin/bookings', label: '📩 Bookings' },
  ]

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div style={{ padding: '0 1.5rem 1rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--gold)', fontWeight: 700 }}>
          ⚡ Admin Dashboard
        </div>
        <div style={{ padding: '0 1.5rem 1.25rem', fontSize: '0.8rem', color: 'var(--gray-400)', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '0.5rem' }}>
          👤 {user.name || user.email || 'Admin'}
        </div>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => isActive ? 'active' : ''}>
            {l.label}
          </NavLink>
        ))}
      </aside>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  )
}
