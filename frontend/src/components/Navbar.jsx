import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../stores/auth'

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth()
  const location = useLocation()
  const isAdminPage = location.pathname.startsWith('/admin')

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="icon">🕌</span> SilkRoute.ai
      </Link>

      <div className="navbar-links">
        <Link to="/search?destination=all" className={location.pathname === '/search' ? 'active' : ''}>
          Destinations
        </Link>
        <Link to="/search?type=tour" className={location.pathname === '/search' && location.search.includes('tour') ? 'active' : ''}>
          Tours
        </Link>
        <Link to="/search?type=hotel">Hotels</Link>

        {/* Only show AI Dashboard link to admins */}
        {isAdmin && (
          <Link to="/admin" className={`nav-btn nav-btn-gold ${isAdminPage ? 'active' : ''}`}>
            ⚡ AI Dashboard
          </Link>
        )}

        {user ? (
          <>
            <Link to="/my-bookings" className="nav-btn nav-btn-outline">My Bookings</Link>
            <span style={{ color: 'var(--gray-400)', fontSize: '0.85rem', padding: '0 0.25rem' }}>
              {user.name?.split(' ')[0]}
            </span>
            <button onClick={logout} className="nav-btn nav-btn-outline">Sign Out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-btn nav-btn-outline">Sign In</Link>
            <Link to="/register" className="nav-btn nav-btn-primary">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  )
}
