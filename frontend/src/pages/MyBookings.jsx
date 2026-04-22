import { useMyBookings, useCancelBooking } from '../api/hooks'
import { Link } from 'react-router-dom'
import { useAuth } from '../stores/auth'
import { useToast } from '../stores/toast'

const STATUS_COLOR = {
  inquiry: 'var(--gold)',
  confirmed: 'var(--teal)',
  cancelled: 'var(--gray-500)',
  pending: 'var(--gray-400)',
}

export default function MyBookings() {
  const { user } = useAuth()
  const { addToast } = useToast()
  const { data: bookings, isLoading } = useMyBookings()
  const cancelBooking = useCancelBooking()

  const handleCancel = (id) => {
    if (!confirm('Cancel this booking inquiry?')) return
    cancelBooking.mutate(id, {
      onSuccess: () => addToast('Booking cancelled.'),
      onError: (e) => addToast(e.response?.data?.detail || 'Could not cancel booking.', 'error'),
    })
  }

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <h1>Sign In Required</h1>
          <p>Please sign in to view your bookings.</p>
          <Link to="/login" className="btn btn-primary">Sign In</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="search-page" style={{ paddingTop: '5rem' }}>
      <div className="search-page-header">
        <h1>My Bookings</h1>
        <p style={{ color: 'var(--gray-400)' }}>Track your travel inquiries and reservations</p>
      </div>

      {isLoading ? (
        <div className="loading"><div className="spinner" /></div>
      ) : bookings?.length ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {bookings.map(b => (
            <div key={b.id} style={{
              background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid rgba(255,255,255,0.07)',
              padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap',
            }}>
              {/* Title + location */}
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.2rem' }}>
                  {b.listing_slug
                    ? <Link to={`/listing/${b.listing_slug}`} style={{ color: 'var(--white)' }}>{b.listing_title || `Listing #${b.listing_id}`}</Link>
                    : (b.listing_title || `Listing #${b.listing_id}`)
                  }
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>Inquiry #{b.id}</div>
              </div>

              {/* Guests */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Guests</div>
                <div style={{ fontWeight: 600 }}>{b.guest_count}</div>
              </div>

              {/* Check-in */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Check In</div>
                <div style={{ fontWeight: 600 }}>{b.check_in || '—'}</div>
              </div>

              {/* Total */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total</div>
                <div style={{ fontWeight: 700, color: 'var(--gold)' }}>{b.total_price ? `$${b.total_price.toFixed(0)}` : '—'}</div>
              </div>

              {/* Status */}
              <div>
                <span className={`status-badge status-${b.status}`}>{b.status}</span>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {b.listing_slug && (
                  <Link to={`/listing/${b.listing_slug}`} className="btn btn-sm btn-ghost" style={{ padding: '0.3rem 0.75rem', fontSize: '0.8rem' }}>
                    View
                  </Link>
                )}
                {['inquiry', 'pending'].includes(b.status) && (
                  <button
                    className="btn btn-sm btn-danger"
                    style={{ padding: '0.3rem 0.75rem', fontSize: '0.8rem' }}
                    onClick={() => handleCancel(b.id)}
                    disabled={cancelBooking.isPending}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No bookings yet</h3>
          <p>Start exploring and request your first booking!</p>
          <Link to="/search" className="btn btn-primary" style={{ marginTop: '1rem' }}>Browse Experiences</Link>
        </div>
      )}
    </div>
  )
}
