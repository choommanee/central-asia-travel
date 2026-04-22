import { useState } from 'react'
import Modal from '../../components/Modal'
import {
  useAdminDeals, useUpdateDeal, useScanDeals, useProcessDeal, useGenerateListing
} from '../../api/hooks'
import { useToast } from '../../stores/toast'

const STAGES = ['discovered', 'email_drafted', 'email_sent', 'replied', 'negotiating', 'confirmed', 'published']
const STAGE_LABELS = {
  discovered: '🔍 Discovered',
  email_drafted: '📝 Email Drafted',
  email_sent: '📤 Email Sent',
  replied: '📩 Replied',
  negotiating: '🤝 Negotiating',
  confirmed: '✅ Confirmed',
  published: '🌐 Published',
}

export default function DealPipeline() {
  const { data: deals, isLoading } = useAdminDeals()
  const updateDeal = useUpdateDeal()
  const scanDeals = useScanDeals()
  const processDeal = useProcessDeal()
  const generateListing = useGenerateListing()
  const { addToast } = useToast()

  const [negModal, setNegModal] = useState(null) // deal being negotiated
  const [negForm, setNegForm] = useState({ negotiated_price: '', notes: '' })
  const [detailModal, setDetailModal] = useState(null)

  const grouped = STAGES.reduce((acc, s) => {
    acc[s] = deals?.filter(d => d.status === s) || []
    return acc
  }, {})

  const handleAdvance = (deal) => {
    const next = STAGES[STAGES.indexOf(deal.status) + 1]
    if (!next) return
    if (deal.status === 'replied') {
      // Go into negotiating — open negotiation modal
      setNegForm({ negotiated_price: deal.negotiated_price || '', notes: '' })
      setNegModal(deal)
      return
    }
    updateDeal.mutate({ id: deal.id, status: next }, {
      onSuccess: () => addToast(`Deal advanced to ${STAGE_LABELS[next]}`),
      onError: () => addToast('Update failed', 'error'),
    })
  }

  const handleNegotiationSubmit = (e) => {
    e.preventDefault()
    updateDeal.mutate({
      id: negModal.id,
      status: 'negotiating',
      negotiated_price: parseFloat(negForm.negotiated_price),
    }, {
      onSuccess: () => { addToast('Negotiation price saved 🤝'); setNegModal(null) },
      onError: () => addToast('Update failed', 'error'),
    })
  }

  const handleConfirm = (deal) => {
    updateDeal.mutate({ id: deal.id, status: 'confirmed' }, {
      onSuccess: () => addToast('Deal confirmed ✅'),
      onError: () => addToast('Update failed', 'error'),
    })
  }

  const handleDraftEmail = (deal) => {
    processDeal.mutate(deal.id, {
      onSuccess: (r) => addToast(`Draft email created for ${deal.supplier_name || 'supplier'} 📧`),
      onError: () => addToast('Process failed', 'error'),
    })
  }

  const handleGenerateListing = (deal) => {
    generateListing.mutate(deal.id, {
      onSuccess: () => addToast('AI listing generated 🤖'),
      onError: () => addToast('Generation failed', 'error'),
    })
  }

  const margin = (deal) => {
    if (!deal.negotiated_price || !deal.original_price) return null
    const pct = ((deal.original_price - deal.negotiated_price) / deal.original_price * 100).toFixed(0)
    return pct
  }

  if (isLoading) return <div className="loading"><div className="spinner" /></div>

  return (
    <div className="fade-in">
      <div className="admin-header">
        <div>
          <h1>🤖 Deal Pipeline</h1>
          <span style={{ color: 'var(--gray-400)' }}>{deals?.length || 0} total deals</span>
        </div>
        <button
          className="btn btn-gold"
          onClick={() => scanDeals.mutate(null, {
            onSuccess: (r) => addToast(`✅ AI scanned and discovered ${r.new_deals} new deals`),
            onError: () => addToast('Scan failed', 'error'),
          })}
          disabled={scanDeals.isPending}
        >
          {scanDeals.isPending ? '⏳ Scanning...' : '🔍 AI Scan Deals'}
        </button>
      </div>

      {/* Kanban board */}
      <div className="kanban-board">
        {STAGES.map(stage => (
          <div key={stage} className="kanban-col">
            <div className="kanban-col-header">
              <span>{STAGE_LABELS[stage]}</span>
              <span className="kanban-count">{grouped[stage].length}</span>
            </div>
            {grouped[stage].map(deal => (
              <div key={deal.id} className="kanban-card" onClick={() => setDetailModal(deal)}>
                <div className="kanban-card-title">{deal.supplier_name || `Deal #${deal.id}`}</div>
                <div className="kanban-card-sub">{deal.deal_type} · {deal.original_price ? `$${deal.original_price}` : 'TBD'}</div>

                {deal.negotiated_price && (
                  <div className="kanban-price-row">
                    <span style={{ color: 'var(--gray-400)', textDecoration: 'line-through' }}>${deal.original_price}</span>
                    <span style={{ color: 'var(--teal)', fontWeight: 700 }}>→ ${deal.negotiated_price}</span>
                    {margin(deal) && <span className="savings-badge">-{margin(deal)}%</span>}
                  </div>
                )}

                {deal.ai_summary && (
                  <p className="kanban-summary">{deal.ai_summary.slice(0, 80)}...</p>
                )}

                {/* Action buttons — stop prop so card click doesn't fire */}
                <div className="kanban-actions" onClick={e => e.stopPropagation()}>
                  {stage === 'discovered' && (
                    <button className="btn-sm btn-teal" onClick={() => handleDraftEmail(deal)} disabled={processDeal.isPending}>
                      📧 Draft Email
                    </button>
                  )}
                  {stage === 'replied' && (
                    <button className="btn-sm btn-gold" onClick={() => handleAdvance(deal)}>
                      🤝 Negotiate
                    </button>
                  )}
                  {stage === 'negotiating' && (
                    <>
                      <button className="btn-sm btn-teal" onClick={() => { setNegForm({ negotiated_price: deal.negotiated_price || '', notes: '' }); setNegModal(deal) }}>
                        ✏️ Update Price
                      </button>
                      <button className="btn-sm btn-green" onClick={() => handleConfirm(deal)}>
                        ✅ Confirm
                      </button>
                    </>
                  )}
                  {stage === 'confirmed' && (
                    <button className="btn-sm btn-gold" onClick={() => handleGenerateListing(deal)} disabled={generateListing.isPending}>
                      🤖 Generate Listing
                    </button>
                  )}
                  {!['discovered', 'replied', 'negotiating', 'confirmed', 'published'].includes(stage) && (
                    <button className="btn-sm btn-ghost-sm" onClick={() => handleAdvance(deal)} disabled={updateDeal.isPending}>
                      → Advance
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Negotiation Modal */}
      {negModal && (
        <Modal title={`🤝 Negotiate — ${negModal.supplier_name || `Deal #${negModal.id}`}`} onClose={() => setNegModal(null)} size="sm">
          <form onSubmit={handleNegotiationSubmit} className="form-grid">
            <div className="neg-info">
              <div className="neg-info-row">
                <span>OTA Price</span>
                <span style={{ color: 'var(--gray-400)', textDecoration: 'line-through' }}>
                  ${negModal.original_price || '—'}
                </span>
              </div>
              <div className="neg-info-row">
                <span>Deal Type</span>
                <span>{negModal.deal_type}</span>
              </div>
            </div>
            <div className="form-group">
              <label>Negotiated Price (USD) *</label>
              <input
                type="number" step="0.01" min="0" required
                value={negForm.negotiated_price}
                onChange={e => setNegForm(f => ({ ...f, negotiated_price: e.target.value }))}
                placeholder={`Target: $${((negModal.original_price || 100) * 0.85).toFixed(0)} (15% below OTA)`}
                style={{ fontSize: '1.25rem', fontWeight: 700 }}
              />
              {negForm.negotiated_price && negModal.original_price && (
                <p style={{ color: 'var(--teal)', fontSize: '0.8rem', margin: '4px 0 0' }}>
                  ✅ {((negModal.original_price - negForm.negotiated_price) / negModal.original_price * 100).toFixed(1)}% below OTA — 
                  Platform markup revenue: ${(negModal.original_price - negForm.negotiated_price).toFixed(2)}
                </p>
              )}
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setNegModal(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={updateDeal.isPending}>
                {updateDeal.isPending ? 'Saving...' : 'Save & Move to Negotiating'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Deal Detail Modal */}
      {detailModal && (
        <Modal title={`📋 Deal Details — #${detailModal.id}`} onClose={() => setDetailModal(null)} size="md">
          <div className="deal-detail">
            <div className="deal-detail-grid">
              <div><label>Supplier</label><span>{detailModal.supplier_name}</span></div>
              <div><label>Type</label><span>{detailModal.deal_type}</span></div>
              <div><label>Status</label><span className={`status-badge status-${detailModal.status}`}>{detailModal.status}</span></div>
              <div><label>OTA Price</label><span>${detailModal.original_price || '—'}</span></div>
              <div><label>Negotiated</label><span style={{ color: 'var(--teal)', fontWeight: 700 }}>{detailModal.negotiated_price ? `$${detailModal.negotiated_price}` : '—'}</span></div>
              <div><label>Margin</label><span style={{ color: 'var(--gold)' }}>{margin(detailModal) ? `${margin(detailModal)}%` : '—'}</span></div>
            </div>
            {detailModal.ai_summary && (
              <div style={{ marginTop: '1rem' }}>
                <label style={{ color: 'var(--gray-400)', fontSize: '0.75rem', textTransform: 'uppercase' }}>AI Summary</label>
                <p style={{ color: 'var(--gray-200)', marginTop: '0.5rem', lineHeight: 1.6 }}>{detailModal.ai_summary}</p>
              </div>
            )}
            {detailModal.source_url && (
              <div style={{ marginTop: '1rem' }}>
                <a href={detailModal.source_url} target="_blank" rel="noreferrer" style={{ color: 'var(--teal)', fontSize: '0.875rem' }}>
                  🔗 View Source Deal
                </a>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  )
}
