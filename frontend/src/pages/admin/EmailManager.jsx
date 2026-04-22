import { useState } from 'react'
import { useAdminEmails, useApproveEmail, useSendEmail } from '../../api/hooks'
import { useToast } from '../../stores/toast'

export default function EmailManager() {
  const { data: emails, isLoading } = useAdminEmails()
  const approveEmail = useApproveEmail()
  const sendEmail = useSendEmail()
  const { addToast } = useToast()
  const [expandedId, setExpandedId] = useState(null)

  const handleApprove = (id) => {
    approveEmail.mutate(id, {
      onSuccess: () => addToast('Email approved ✅'),
      onError: () => addToast('Approve failed', 'error'),
    })
  }

  const handleSend = (id) => {
    sendEmail.mutate(id, {
      onSuccess: () => addToast('Email sent 📤'),
      onError: () => addToast('Send failed', 'error'),
    })
  }

  if (isLoading) return <div className="loading"><div className="spinner" /></div>

  return (
    <div className="fade-in">
      <div className="admin-header">
        <h1>✉️ Email Manager</h1>
        <span style={{ color: 'var(--gray-400)' }}>{emails?.length || 0} threads</span>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th style={{ width: 32 }}></th>
            <th>Direction</th>
            <th>Subject</th>
            <th>Supplier</th>
            <th>Status</th>
            <th>AI Draft</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {emails?.map(e => (
            <>
              <tr key={e.id} style={{ cursor: 'pointer' }} onClick={() => setExpandedId(expandedId === e.id ? null : e.id)}>
                <td style={{ textAlign: 'center', color: 'var(--gray-500)', fontSize: '0.7rem' }}>
                  {expandedId === e.id ? '▾' : '▸'}
                </td>
                <td>{e.direction === 'outbound' ? '📤' : '📥'} {e.direction}</td>
                <td style={{ maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.subject}</td>
                <td>{e.supplier_name || `#${e.supplier_id}`}</td>
                <td><span className={`status-badge status-${e.status}`}>{e.status}</span></td>
                <td>{e.ai_drafted ? '🤖 Yes' : '—'}</td>
                <td onClick={ev => ev.stopPropagation()}>
                  <div style={{ display: 'flex', gap: '0.3rem' }}>
                    {e.status === 'drafted' && (
                      <>
                        <button className="btn btn-sm btn-primary" onClick={() => handleApprove(e.id)} disabled={approveEmail.isPending}>
                          Approve
                        </button>
                      </>
                    )}
                    {e.status === 'approved' && (
                      <button className="btn btn-sm btn-gold" onClick={() => handleSend(e.id)} disabled={sendEmail.isPending}>
                        📤 Send
                      </button>
                    )}
                    {e.status === 'sent' && (
                      <span style={{ color: 'var(--teal)', fontSize: '0.8rem' }}>✓ Sent</span>
                    )}
                  </div>
                </td>
              </tr>
              {expandedId === e.id && (
                <tr key={`${e.id}-body`}>
                  <td colSpan={7} style={{ padding: 0 }}>
                    <div style={{
                      background: 'rgba(255,255,255,0.03)', borderTop: '1px solid rgba(255,255,255,0.06)',
                      padding: '1rem 1.5rem', fontFamily: 'monospace', fontSize: '0.85rem',
                      color: 'var(--gray-300)', whiteSpace: 'pre-wrap', lineHeight: 1.7,
                      borderLeft: '3px solid var(--teal)',
                    }}>
                      <div style={{ fontSize: '0.7rem', color: 'var(--gray-500)', marginBottom: '0.5rem', fontFamily: 'var(--font)' }}>
                        Subject: {e.subject}
                      </div>
                      {e.body || <em style={{ color: 'var(--gray-500)' }}>No body content</em>}
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>

      {(!emails || emails.length === 0) && (
        <div className="empty-state">
          <h3>No email threads yet</h3>
          <p>Use Deal Pipeline → "Draft Email" to create AI outreach emails.</p>
        </div>
      )}
    </div>
  )
}
