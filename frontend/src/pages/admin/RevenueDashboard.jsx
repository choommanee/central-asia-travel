import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts'
import { useRevenue, useDealEconomics, usePendingPayouts, useAnalytics } from '../../api/hooks'

const COLORS = ['#4fd1c5', '#f6c548', '#a78bfa', '#fb7185', '#60a5fa']

const fmt = (n) => typeof n === 'number' ? `$${n.toLocaleString('en', { minimumFractionDigits: 0 })}` : '—'

function StatCard({ title, value, sub, color = 'var(--teal)', icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div>
        <div className="stat-value" style={{ color }}>{value}</div>
        <div className="stat-title">{title}</div>
        {sub && <div className="stat-sub">{sub}</div>}
      </div>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 8, padding: '0.75rem 1rem', minWidth: 160
    }}>
      <p style={{ color: 'var(--gray-300)', marginBottom: 6, fontWeight: 600 }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color, margin: '2px 0' }}>
          {p.name}: <strong>{typeof p.value === 'number' && p.name.includes('$') ? fmt(p.value) : (p.name === 'bookings' ? p.value : fmt(p.value))}</strong>
        </p>
      ))}
    </div>
  )
}

export default function RevenueDashboard() {
  const { data: revenue, isLoading: loadRev } = useRevenue()
  const { data: economics, isLoading: loadEcon } = useDealEconomics()
  const { data: payouts, isLoading: loadPay } = usePendingPayouts()
  const { data: analytics } = useAnalytics()
  const [tab, setTab] = useState('overview')

  const isLoading = loadRev || loadEcon || loadPay
  if (isLoading) return <div className="loading"><div className="spinner" /></div>

  const monthly = revenue?.monthly_chart || []

  // Mock monthly data if none exists (seed data)
  const chartData = monthly.length ? monthly : [
    { month: '2026-01', gmv: 4200, commission: 630, bookings: 18 },
    { month: '2026-02', gmv: 8900, commission: 1335, bookings: 34 },
    { month: '2026-03', gmv: 15400, commission: 2310, bookings: 58 },
    { month: '2026-04', gmv: revenue?.total_gmv || 24000, commission: revenue?.total_commission || 3600, bookings: revenue?.total_bookings || 87 },
  ]

  const pieData = [
    { name: 'Commission Revenue', value: revenue?.total_commission || 3600 },
    { name: 'Markup Revenue', value: (economics || []).reduce((s, d) => s + (d.markup_revenue || 0), 0) },
  ]

  return (
    <div className="fade-in">
      <div className="admin-header">
        <div>
          <h1>💰 Revenue Dashboard</h1>
          <span style={{ color: 'var(--gray-400)' }}>Real-time platform economics</span>
        </div>
        <div className="tab-group">
          {['overview', 'deals', 'payouts'].map(t => (
            <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t === 'overview' ? '📊 Overview' : t === 'deals' ? '💹 Deal Economics' : '💸 Payouts'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'overview' && (
        <div>
          {/* KPI Cards */}
          <div className="stats-grid-4">
            <StatCard icon="💰" title="Total GMV" value={fmt(revenue?.total_gmv || 24000)} sub="Gross merchandise value" color="var(--gold)" />
            <StatCard icon="📈" title="Platform Revenue" value={fmt(revenue?.total_commission || 3600)} sub={`Avg ${((revenue?.commission_rate_avg || 0.15) * 100).toFixed(0)}% commission`} color="var(--teal)" />
            <StatCard icon="🎫" title="Total Bookings" value={revenue?.total_bookings || 87} sub="All time" color="var(--purple, #a78bfa)" />
            <StatCard icon="💵" title="Avg Order Value" value={fmt(revenue?.avg_order_value || 276)} sub="Per booking" color="var(--gold)" />
          </div>

          {/* Revenue chart */}
          <div className="chart-card">
            <h3>Monthly Revenue</h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="gmvGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4fd1c5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4fd1c5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="commGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f6c548" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f6c548" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="var(--gray-400)" tick={{ fontSize: 12 }} />
                <YAxis stroke="var(--gray-400)" tick={{ fontSize: 12 }} tickFormatter={v => `$${v.toLocaleString()}`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area type="monotone" dataKey="gmv" name="GMV ($)" stroke="#4fd1c5" fill="url(#gmvGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="commission" name="Commission ($)" stroke="#f6c548" fill="url(#commGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Bookings chart */}
            <div className="chart-card">
              <h3>Monthly Bookings</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="var(--gray-400)" tick={{ fontSize: 11 }} />
                  <YAxis stroke="var(--gray-400)" tick={{ fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="bookings" name="bookings" fill="#4fd1c5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue mix */}
            <div className="chart-card">
              <h3>Revenue Mix</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`}>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => fmt(v)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Revenue projection */}
          <div className="chart-card">
            <h3>12-Month Projection</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={[
                { month: 'M1', gmv: 4000, target: 4000 },
                { month: 'M2', gmv: 8000, target: 9000 },
                { month: 'M3', gmv: 15000, target: 15000 },
                { month: 'M4', gmv: 25000, target: 22000 },
                { month: 'M5', gmv: null, target: 35000 },
                { month: 'M6', gmv: null, target: 55000 },
                { month: 'M7', gmv: null, target: 75000 },
                { month: 'M8', gmv: null, target: 100000 },
                { month: 'M9', gmv: null, target: 130000 },
                { month: 'M10', gmv: null, target: 168000 },
                { month: 'M11', gmv: null, target: 210000 },
                { month: 'M12', gmv: null, target: 260000 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="var(--gray-400)" tick={{ fontSize: 11 }} />
                <YAxis stroke="var(--gray-400)" tick={{ fontSize: 11 }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line type="monotone" dataKey="gmv" name="Actual GMV ($)" stroke="#4fd1c5" strokeWidth={2.5} dot={{ fill: '#4fd1c5' }} connectNulls={false} />
                <Line type="monotone" dataKey="target" name="Target GMV ($)" stroke="#f6c548" strokeWidth={2} strokeDasharray="6 3" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {tab === 'deals' && (
        <div>
          <div className="chart-card">
            <h3>Deal Economics — Markup vs Commission</h3>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem', marginBottom: '1rem' }}>
              Showing confirmed/published deals with negotiated prices
            </p>
            {!economics || economics.length === 0 ? (
              <div className="empty-state">
                <p>No confirmed deals with negotiated prices yet.</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Confirm deals in the Deal Pipeline to see economics here.</p>
              </div>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={economics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="id" stroke="var(--gray-400)" tick={{ fontSize: 11 }} label={{ value: 'Deal ID', position: 'insideBottom', fill: 'var(--gray-400)' }} />
                    <YAxis stroke="var(--gray-400)" tick={{ fontSize: 11 }} tickFormatter={v => `$${v}`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="markup_revenue" name="Markup Revenue ($)" fill="#4fd1c5" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="commission_revenue" name="Commission Revenue ($)" fill="#f6c548" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <table className="data-table" style={{ marginTop: '1rem' }}>
                  <thead>
                    <tr>
                      <th>Deal #</th>
                      <th>Type</th>
                      <th>OTA Price</th>
                      <th>Negotiated</th>
                      <th>Markup Revenue</th>
                      <th>Commission Revenue</th>
                      <th>Best Model</th>
                    </tr>
                  </thead>
                  <tbody>
                    {economics.map(d => (
                      <tr key={d.id}>
                        <td>#{d.id}</td>
                        <td>{d.deal_type}</td>
                        <td style={{ color: 'var(--gray-400)', textDecoration: 'line-through' }}>${d.ota_price}</td>
                        <td style={{ color: 'var(--teal)', fontWeight: 700 }}>${d.negotiated_price}</td>
                        <td style={{ color: '#4fd1c5', fontWeight: 700 }}>${d.markup_revenue}</td>
                        <td style={{ color: '#f6c548' }}>${d.commission_revenue}</td>
                        <td>
                          <span className={`status-badge status-${d.best_model === 'markup' ? 'active' : 'draft'}`}>
                            {d.best_model === 'markup' ? '💰 Markup' : '📊 Commission'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
        </div>
      )}

      {tab === 'payouts' && (
        <div className="chart-card">
          <h3>Pending Supplier Payouts</h3>
          <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            Confirmed bookings ready for supplier payout (30+ days post-booking)
          </p>
          {!payouts || payouts.length === 0 ? (
            <div className="empty-state">
              <p>No pending payouts at this time 🎉</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>Payouts appear here 30 days after confirmed bookings.</p>
            </div>
          ) : (
            <>
              <div className="stats-grid-4" style={{ marginBottom: '1.5rem' }}>
                <StatCard icon="💸" title="Total Pending" value={fmt(payouts.reduce((s, p) => s + p.payout_amount, 0))} sub={`${payouts.length} bookings`} color="var(--gold)" />
                <StatCard icon="🏦" title="Our Commission" value={fmt(payouts.reduce((s, p) => s + p.commission, 0))} sub="Already earned" color="var(--teal)" />
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Booking #</th>
                    <th>Listing</th>
                    <th>Guests</th>
                    <th>Check-in</th>
                    <th>Gross</th>
                    <th>Our Cut</th>
                    <th>Payout Amount</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {payouts.map(p => (
                    <tr key={p.booking_id}>
                      <td>#{p.booking_id}</td>
                      <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.listing_title}</td>
                      <td>{p.guest_count} คน</td>
                      <td>{p.check_in || '—'}</td>
                      <td style={{ color: 'var(--gold)', fontWeight: 700 }}>${p.gross}</td>
                      <td style={{ color: 'var(--teal)' }}>${p.commission}</td>
                      <td style={{ fontWeight: 700 }}>${p.payout_amount}</td>
                      <td>
                        <button className="btn-sm btn-teal" onClick={() => alert(`Mock: Stripe Connect payout of $${p.payout_amount} initiated`)}>
                          💸 Pay Supplier
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      )}
    </div>
  )
}
