import { useSearchParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useListings } from '../api/hooks'
import TourCard from '../components/TourCard'

export default function SearchResults() {
  const [params, setParams] = useSearchParams()
  const destination = params.get('destination') || ''
  const type = params.get('type') || ''
  const sort = params.get('sort') || 'relevance'
  const q = params.get('q') || ''
  const minPrice = params.get('min_price') || ''
  const maxPrice = params.get('max_price') || ''

  // Local state for price inputs to avoid re-fetching on every keystroke
  const [priceMin, setPriceMin] = useState(minPrice)
  const [priceMax, setPriceMax] = useState(maxPrice)

  const { data: listings, isLoading } = useListings({
    destination: destination || undefined,
    type: type || undefined,
    sort,
    q: q || undefined,
    min_price: minPrice || undefined,
    max_price: maxPrice || undefined,
  })

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  const applyPriceFilter = () => {
    const next = new URLSearchParams(params)
    if (priceMin) next.set('min_price', priceMin); else next.delete('min_price')
    if (priceMax) next.set('max_price', priceMax); else next.delete('max_price')
    setParams(next)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const val = e.target.q.value.trim()
    updateFilter('q', val)
  }

  // Sync local price state if URL changes externally
  useEffect(() => { setPriceMin(params.get('min_price') || '') }, [params])
  useEffect(() => { setPriceMax(params.get('max_price') || '') }, [params])

  return (
    <div className="search-page" style={{ paddingTop: '5rem' }}>
      <div className="search-page-header">
        <h1>
          {q ? `Results for "${q}"`
            : destination ? `Explore ${destination}`
            : type ? `${type.charAt(0).toUpperCase() + type.slice(1)}s`
            : 'All Experiences'}
        </h1>
        <p style={{ color: 'var(--gray-400)', marginTop: '0.5rem' }}>
          {isLoading ? 'Searching…' : `${listings?.length || 0} results found`}
        </p>
      </div>

      {/* Text Search */}
      <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input
          name="q"
          defaultValue={q}
          className="search-input"
          placeholder="🔍 Search tours, hotels, destinations..."
          style={{ flex: 1, maxWidth: 480 }}
        />
        <button type="submit" className="btn btn-primary">Search</button>
        {q && (
          <button type="button" className="btn btn-ghost" onClick={() => updateFilter('q', '')}>
            ✕ Clear
          </button>
        )}
      </form>

      {/* Filters Row */}
      <div className="search-filters" style={{ flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <select className="filter-select" value={destination} onChange={e => updateFilter('destination', e.target.value)}>
          <option value="">All Destinations</option>
          <option value="Uzbekistan">Uzbekistan</option>
          <option value="Kyrgyzstan">Kyrgyzstan</option>
          <option value="Kazakhstan">Kazakhstan</option>
          <option value="Tajikistan">Tajikistan</option>
          <option value="Turkmenistan">Turkmenistan</option>
        </select>
        <select className="filter-select" value={type} onChange={e => updateFilter('type', e.target.value)}>
          <option value="">All Types</option>
          <option value="tour">Tours</option>
          <option value="hotel">Hotels</option>
          <option value="package">Packages</option>
        </select>
        <select className="filter-select" value={sort} onChange={e => updateFilter('sort', e.target.value)}>
          <option value="relevance">Sort: Relevance</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
          <option value="newest">Newest</option>
        </select>

        {/* Price Range */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>$</span>
          <input
            type="number" min="0" placeholder="Min"
            value={priceMin}
            onChange={e => setPriceMin(e.target.value)}
            className="filter-select"
            style={{ width: 80 }}
          />
          <span style={{ color: 'var(--gray-400)' }}>–</span>
          <input
            type="number" min="0" placeholder="Max"
            value={priceMax}
            onChange={e => setPriceMax(e.target.value)}
            className="filter-select"
            style={{ width: 80 }}
          />
          <button className="btn btn-sm btn-ghost" onClick={applyPriceFilter} style={{ padding: '0.35rem 0.75rem' }}>
            Apply
          </button>
          {(minPrice || maxPrice) && (
            <button
              className="btn btn-sm btn-ghost"
              onClick={() => { setPriceMin(''); setPriceMax(''); updateFilter('min_price', ''); updateFilter('max_price', '') }}
              style={{ padding: '0.35rem 0.5rem', color: 'var(--gray-400)' }}
            >✕</button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="loading"><div className="spinner" /></div>
      ) : listings?.length ? (
        <div className="tours-grid">
          {listings.map(l => <TourCard key={l.id} listing={l} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No results found</h3>
          <p>Try changing your filters or search terms.</p>
        </div>
      )}
    </div>
  )
}
