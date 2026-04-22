import { Link } from 'react-router-dom'

export default function TourCard({ listing }) {
  return (
    <Link to={`/listing/${listing.slug}`} className="tour-card fade-in">
      <div className="tour-card-img">
        <img
          src={listing.images?.[0] || 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=600'}
          alt={listing.title}
        />
        {listing.ai_generated && (
          <span className="ai-badge">🤖 AI Deal</span>
        )}
      </div>
      <div className="tour-card-body">
        <div className="tour-card-location">
          📍 {listing.destination_city}, {listing.destination_country}
        </div>
        <h3 className="tour-card-title">{listing.title}</h3>
        <div className="tour-card-meta">
          {listing.duration_days && <span>📅 {listing.duration_days} days</span>}
          <span>🏷️ {listing.type}</span>
        </div>
        <div className="tour-card-footer">
          <div className="tour-price">
            ${listing.price_amount} <span>/ {listing.price_per}</span>
          </div>
          {listing.rating > 0 && (
            <div className="tour-rating">
              ⭐ {listing.rating} ({listing.review_count})
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
