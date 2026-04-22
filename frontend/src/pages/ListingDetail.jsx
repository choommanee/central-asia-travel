import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { useListing, useCreateBooking } from '../api/hooks'
import { useAuth } from '../stores/auth'
import { useToast } from '../stores/toast'

export default function ListingDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { addToast } = useToast()
  const { data: listing, isLoading } = useListing(slug)
  const createBooking = useCreateBooking()

  const [guests, setGuests] = useState(2)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [requests, setRequests] = useState('')
  const [activeImg, setActiveImg] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  const handleBook = (e) => {
    e.preventDefault()
    if (!user) { navigate('/login'); return }
    createBooking.mutate(
      { listing_id: listing.id, guest_count: guests, check_in: checkIn || null, check_out: checkOut || null, special_requests: requests || null },
      {
        onSuccess: () => { addToast('Inquiry sent! We\'ll get back to you within 24 hours.'); navigate('/my-bookings') },
        onError: () => addToast('Failed to send inquiry.', 'error'),
      }
    )
  }

  if (isLoading) return <div className="loading" style={{ minHeight: '100vh' }}><div className="spinner" /></div>
  if (!listing) return <div className="empty-state" style={{ paddingTop: '8rem' }}><h3>Listing not found</h3></div>

  const images = listing.images?.length
    ? listing.images
    : ['https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=1200']

  return (
    <div className="listing-page">
      {/* Back link */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '1.5rem 2rem 0' }}>
        <Link to="/search" style={{ color: 'var(--gray-400)', fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
          ← Back to results
        </Link>
      </div>

      {/* Hero Image + Gallery */}
      <div className="listing-hero" style={{ position: 'relative', cursor: 'zoom-in' }} onClick={() => setLightbox(true)}>
        <img src={images[activeImg]} alt={listing.title} />
        {listing.ai_generated && (
          <span className="ai-badge" style={{ position: 'absolute', top: 16, left: 16, zIndex: 2 }}>🤖 AI Deal</span>
        )}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); setActiveImg(i => (i - 1 + images.length) % images.length) }}
              style={galleryBtnStyle('left')}
            >‹</button>
            <button
              onClick={(e) => { e.stopPropagation(); setActiveImg(i => (i + 1) % images.length) }}
              style={galleryBtnStyle('right')}
            >›</button>
            <div style={dotRowStyle}>
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setActiveImg(i) }}
                  style={{ ...dotStyle, background: i === activeImg ? 'white' : 'rgba(255,255,255,0.4)' }}
                />
              ))}
            </div>
          </>
        )}
        {images.length > 1 && (
          <span style={{ position: 'absolute', bottom: 16, right: 16, background: 'rgba(0,0,0,0.55)', borderRadius: 20, padding: '4px 12px', fontSize: '0.8rem', color: 'white' }}>
            {activeImg + 1} / {images.length}
          </span>
        )}
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div style={{ maxWidth: 1200, margin: '0.75rem auto', padding: '0 2rem', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImg(i)}
              style={{
                flexShrink: 0, padding: 0, border: i === activeImg ? '2px solid var(--teal)' : '2px solid transparent',
                borderRadius: 8, overflow: 'hidden', cursor: 'pointer', background: 'none',
              }}
            >
              <img src={img} alt="" style={{ width: 72, height: 52, objectFit: 'cover', display: 'block' }} />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(false)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <img
            src={images[activeImg]}
            alt={listing.title}
            style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: 12, objectFit: 'contain' }}
            onClick={e => e.stopPropagation()}
          />
          <button
            onClick={(e) => { e.stopPropagation(); setActiveImg(i => (i - 1 + images.length) % images.length) }}
            style={{ ...galleryBtnStyle('left'), fontSize: '2rem' }}
          >‹</button>
          <button
            onClick={(e) => { e.stopPropagation(); setActiveImg(i => (i + 1) % images.length) }}
            style={{ ...galleryBtnStyle('right'), fontSize: '2rem' }}
          >›</button>
          <button
            onClick={() => setLightbox(false)}
            style={{ position: 'absolute', top: 20, right: 24, background: 'none', border: 'none', color: 'white', fontSize: '2rem', cursor: 'pointer' }}
          >✕</button>
        </div>
      )}

      <div className="listing-grid">
        <div className="listing-info">
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span className={`status-badge status-${listing.type}`}>{listing.type}</span>
          </div>

          <h1>{listing.title}</h1>
          <p className="listing-location">📍 {listing.destination_city}, {listing.destination_country}
            {listing.duration_days && ` · 📅 ${listing.duration_days} days`}
            {listing.rating > 0 && ` · ⭐ ${listing.rating} (${listing.review_count} reviews)`}
          </p>

          <div className="listing-section">
            <h3>About This Experience</h3>
            <p>{listing.description}</p>
          </div>

          {listing.highlights?.length > 0 && (
            <div className="listing-section">
              <h3>Highlights</h3>
              <div className="listing-tags">
                {listing.highlights.map((h, i) => <span className="listing-tag" key={i}>✨ {h}</span>)}
              </div>
            </div>
          )}

          {listing.inclusions?.length > 0 && (
            <div className="listing-section">
              <h3>What's Included</h3>
              <ul className="listing-list">
                {listing.inclusions.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          )}

          {listing.exclusions?.length > 0 && (
            <div className="listing-section">
              <h3>Not Included</h3>
              <ul className="listing-list exclusions">
                {listing.exclusions.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          )}
        </div>

        {/* Booking Card */}
        <div>
          <div className="booking-card">
            <div className="booking-price-display">${listing.price_amount} <span>/ {listing.price_per}</span></div>
            {listing.rating > 0 && <div style={{ color: 'var(--gold)', fontSize: '0.9rem' }}>⭐ {listing.rating} · {listing.review_count} reviews</div>}

            <form className="booking-form" onSubmit={handleBook}>
              <div className="form-group">
                <label>Guests</label>
                <input type="number" min={1} max={20} value={guests} onChange={e => setGuests(+e.target.value)} />
              </div>
              <div className="form-group">
                <label>Check In</label>
                <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
              </div>
              {listing.type === 'hotel' && (
                <div className="form-group">
                  <label>Check Out</label>
                  <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
                </div>
              )}
              <div className="form-group">
                <label>Special Requests</label>
                <textarea rows={3} value={requests} onChange={e => setRequests(e.target.value)} placeholder="Any special requirements..." />
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--gray-400)' }}>${listing.price_amount} × {guests} guests</span>
                  <span style={{ fontWeight: 600 }}>${(listing.price_amount * guests).toFixed(0)}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-gold btn-full btn-lg" disabled={createBooking.isPending}>
                {createBooking.isPending ? 'Sending...' : '📩 Request to Book'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

const galleryBtnStyle = (side) => ({
  position: 'absolute', top: '50%', transform: 'translateY(-50%)',
  [side]: 16,
  background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white',
  fontSize: '1.5rem', borderRadius: '50%', width: 40, height: 40,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer', zIndex: 2,
})

const dotRowStyle = {
  position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
  display: 'flex', gap: 6, zIndex: 2,
}

const dotStyle = {
  width: 8, height: 8, borderRadius: '50%', border: 'none', cursor: 'pointer', padding: 0,
}
