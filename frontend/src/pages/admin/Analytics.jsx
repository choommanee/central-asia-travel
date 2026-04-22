import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useAnalytics } from '../../api/hooks'

const COLORS = ['#4fd1c5', '#f6c548', '#a78bfa', '#fb7185', '#60a5fa', '#34d399', '#f97316']

export default function Analytics() {
  const { data, isLoading } = useAnalytics()

  if (isLoading) return <div className="loading"><div className="spinner" /></div>

  const kpiCards = data ? [
    { label: 'Total Deals', value: data.deals?.total || 0, sub: `${data.deals?.conversion_rate || 0}% conversion`, icon: '🤖', color: 'var(--teal)' },
    { label: 'Active Listings', value: data.listings?.active || 0, sub: `of ${data.listings?.total || 0} total`, icon: '📋', color: 'var(--gold)' },
    { label: 'Bookings', value: data.bookings?.total || 0, sub: 'total inquiries', icon: '📩', color: '#a78bfa' },
    { label: 'Emails Sent', value: data.emails?.sent || 0, sub: `${data.emails?.reply_rate || 0}% reply rate`, icon: '✉️', color: '#fb7185' },
    { label: 'Suppliers', value: data.suppliers || 0, sub: 'registered', icon: '🏢', color: 'var(--teal)' },
    { label: 'Users', value: data.users || 0, sub: 'registered', icon: '👤', color: 'var(--gold)' },
  ] : []

  // Deal pipeline chart data
  const dealChart = data?.deals?.by_status
    ? Object.entries(data.deals.by_status).map(([status, count]) => ({ name: status.replace('_', ' '), count }))
    : []

  // Email funnel chart data
  const emailChart = data?.emails ? [
    { name: 'Created', count: data.emails.total || 0 },
    { name: 'Sent', count: data.emails.sent || 0 },
    { name: 'Replied', count: data.emails.replied || 0 },
  ] : []

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div style={{ background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '0.6rem 1rem' }}>
        <p style={{ color: 'var(--gray-300)', fontWeight: 600, marginBottom: 4 }}>{label}</p>
        <p style={{ color: 'var(--teal)' }}>{payload[0]?.value}</p>
      </div>
    )
  }

  return (
    <div className="fade-in">
      <div className="admin-header">
        <h1>📊 Analytics Dashboard</h1>
        <span style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>Platform overview</span>
      </div>

      {/* KPI Grid */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '2rem' }}>
        {kpiCards.map(c => (
          <div className="stat-card" key={c.label}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{c.icon}</div>
            <div className="stat-card-value" style={{ color: c.color }}>{c.value}</div>
            <div className="stat-card-label">{c.label}</div>
            <div className="stat-card-change">{c.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Deal Pipeline Status Chart */}
        {dealChart.length > 0 && (
          <div className="chart-card">
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Deal Pipeline Status</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={dealChart} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" stroke="var(--gray-400)" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" stroke="var(--gray-400)" tick={{ fontSize: 11 }} width={90} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {dealChart.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Email Funnel */}
        {emailChart.length > 0 && (
          <div className="chart-card">
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Email Funnel</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={emailChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--gray-400)" tick={{ fontSize: 11 }} />
                <YAxis stroke="var(--gray-400)" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {emailChart.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '0.75rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--teal)' }}>{data?.emails?.reply_rate || 0}%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Reply Rate</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gold)' }}>{data?.deals?.conversion_rate || 0}%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Deal Conversion</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Deal Status Badges */}
      {data?.deals?.by_status && (
        <div style={{ background: 'var(--ink-light)', borderRadius: 'var(--radius)', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.06)', marginTop: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Deal Stage Breakdown</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {Object.entries(data.deals.by_status).map(([status, count]) => (
              <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className={`status-badge status-${status}`}>{status.replace('_', ' ')}</span>
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
