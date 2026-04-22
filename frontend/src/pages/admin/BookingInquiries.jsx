import { useAdminBookings, useUpdateBookingStatus } from '../../api/hooks'
import { useToast } from '../../stores/toast'

export default function BookingInquiries() {
  const { data: bookings, isLoading } = useAdminBookings()
  const updateStatus = useUpdateBookingStatus()
  const { addToast } = useToast()

  const handleStatusChange = (id, status) => {
    updateStatus.mutate({ id, status }, {
      onSuccess: () => addToast(`Booking #${id} updated to ${status}`),
      onError: () => addToast('Failed to update', 'error'),
    })
  }

  if (isLoading) return <div className="loading"><div className="spinner" /></div>

  return (
    <div className="fade-in">
      <div className="admin-header">
        <h1>📩 Booking Inquiries</h1>
        <span style={{ color: 'var(--gray-400)' }}>{bookings?.length || 0} inquiries</span>
      </div>

      {bookings?.length ? (
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Listing</th>
              <th>Customer</th>
              <th>Guests</th>
              <th>Check In</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b.id}>
                <td>#{b.id}</td>
                <td style={{ fontWeight: 600, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.listing_title || `#${b.listing_id}`}</td>
                <td>{b.user_name || `User #${b.user_id}`}</td>
                <td>{b.guest_count}</td>
                <td>{b.check_in || '—'}</td>
                <td style={{ color: 'var(--gold)', fontWeight: 600 }}>${b.total_price?.toFixed(0) || '—'}</td>
                <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: '0.3rem' }}>
                    {b.status === 'inquiry' && (
                      <>
                        <button className="btn btn-sm btn-primary" onClick={() => handleStatusChange(b.id, 'confirmed')}>
                          ✅ Confirm
                        </button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleStatusChange(b.id, 'cancelled')}>
                          ✕
                        </button>
                      </>
                    )}
                    {b.status === 'confirmed' && (
                      <button className="btn btn-sm btn-danger" onClick={() => handleStatusChange(b.id, 'cancelled')}>
                        Cancel
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="empty-state">
          <h3>No inquiries yet</h3>
          <p>Customer booking inquiries will appear here.</p>
        </div>
      )}
    </div>
  )
}
