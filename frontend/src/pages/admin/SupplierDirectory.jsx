import { useState } from 'react'
import Modal from '../../components/Modal'
import { useAdminSuppliers, useCreateSupplier, useUpdateSupplier, useDeleteSupplier } from '../../api/hooks'
import { useToast } from '../../stores/toast'

const EMPTY = {
  name: '', type: 'tour_agency', email: '', phone: '',
  city: '', country: '', contact_person: '', website: '', auto_approve: false,
}

export default function SupplierDirectory() {
  const { data: suppliers, isLoading } = useAdminSuppliers()
  const createSupplier = useCreateSupplier()
  const updateSupplier = useUpdateSupplier()
  const deleteSupplier = useDeleteSupplier()
  const { addToast } = useToast()

  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [filter, setFilter] = useState('')

  const openAdd = () => { setForm(EMPTY); setModal({ mode: 'add' }) }
  const openEdit = (item) => {
    setForm({
      name: item.name || '',
      type: item.type || 'tour_agency',
      email: item.email || '',
      phone: item.phone || '',
      city: item.city || '',
      country: item.country || '',
      contact_person: item.contact_person || '',
      website: item.website || '',
      auto_approve: item.auto_approve || false,
    })
    setModal({ mode: 'edit', item })
  }
  const openDelete = (item) => setModal({ mode: 'delete', item })
  const closeModal = () => setModal(null)

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm(f => ({ ...f, [e.target.name]: val }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = { ...form }
    if (modal.mode === 'add') {
      createSupplier.mutate(payload, {
        onSuccess: () => { addToast('Supplier created ✅'); closeModal() },
        onError: (e) => addToast(e.response?.data?.detail || 'Create failed', 'error'),
      })
    } else {
      updateSupplier.mutate({ id: modal.item.id, ...payload }, {
        onSuccess: () => { addToast('Supplier updated ✅'); closeModal() },
        onError: (e) => addToast(e.response?.data?.detail || 'Update failed', 'error'),
      })
    }
  }

  const handleDelete = () => {
    deleteSupplier.mutate(modal.item.id, {
      onSuccess: () => { addToast('Supplier deleted'); closeModal() },
      onError: () => addToast('Delete failed', 'error'),
    })
  }

  const filtered = suppliers?.filter(s =>
    !filter ||
    s.name.toLowerCase().includes(filter.toLowerCase()) ||
    s.city?.toLowerCase().includes(filter.toLowerCase()) ||
    s.country?.toLowerCase().includes(filter.toLowerCase())
  ) || []

  if (isLoading) return <div className="loading"><div className="spinner" /></div>

  return (
    <div className="fade-in">
      <div className="admin-header">
        <div>
          <h1>🏢 Supplier Directory</h1>
          <span style={{ color: 'var(--gray-400)' }}>{suppliers?.length || 0} suppliers</span>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <input
            className="search-input" placeholder="🔍 Search suppliers..."
            value={filter} onChange={e => setFilter(e.target.value)}
            style={{ width: 220 }}
          />
          <button className="btn btn-primary" onClick={openAdd}>+ Add Supplier</button>
        </div>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Location</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Auto-Approve</th>
            <th style={{ textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(s => (
            <tr key={s.id}>
              <td style={{ fontWeight: 600 }}>{s.name}</td>
              <td>
                <span className={`status-badge status-${s.type === 'tour_agency' ? 'active' : 'draft'}`}>
                  {s.type.replace('_', ' ')}
                </span>
              </td>
              <td>{s.city}, {s.country}</td>
              <td style={{ color: 'var(--teal)' }}>{s.email || '—'}</td>
              <td>{s.contact_person || '—'}</td>
              <td>{s.auto_approve ? <span style={{color:"var(--gold)"}}>✅ Yes</span> : <span style={{color:"var(--gray-400)"}}>❌ No</span>}</td>
              <td style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center' }}>
                  <button className="btn-icon btn-edit" onClick={() => openEdit(s)} title="Edit">✏️</button>
                  <button className="btn-icon btn-delete" onClick={() => openDelete(s)} title="Delete">🗑️</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add / Edit Modal */}
      {(modal?.mode === 'add' || modal?.mode === 'edit') && (
        <Modal
          title={modal.mode === 'add' ? '➕ Add Supplier' : `✏️ Edit — ${modal.item.name}`}
          onClose={closeModal} size="md"
        >
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-group">
              <label>Company Name *</label>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Blue Domes Travel Agency" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Type *</label>
                <select name="type" value={form.type} onChange={handleChange} required>
                  <option value="tour_agency">Tour Agency</option>
                  <option value="hotel">Hotel</option>
                  <option value="transport">Transport</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Contact Person</label>
                <input name="contact_person" value={form.contact_person} onChange={handleChange} placeholder="Ali Karimov" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input name="city" value={form.city} onChange={handleChange} required placeholder="Samarkand" />
              </div>
              <div className="form-group">
                <label>Country *</label>
                <input name="country" value={form.country} onChange={handleChange} required placeholder="Uzbekistan" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="info@agency.com" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+998 90 123 4567" />
              </div>
            </div>
            <div className="form-group">
              <label>Website</label>
              <input name="website" value={form.website} onChange={handleChange} placeholder="https://agency.com" />
            </div>
            <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.75rem' }}>
              <input
                type="checkbox" id="auto_approve" name="auto_approve"
                checked={form.auto_approve} onChange={handleChange}
                style={{ width: 18, height: 18, cursor: 'pointer' }}
              />
              <label htmlFor="auto_approve" style={{ marginBottom: 0, cursor: 'pointer' }}>
                Auto-approve AI deals from this supplier
              </label>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={createSupplier.isPending || updateSupplier.isPending}>
                {createSupplier.isPending || updateSupplier.isPending ? 'Saving...' : modal.mode === 'add' ? 'Add Supplier' : 'Save Changes'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirm */}
      {modal?.mode === 'delete' && (
        <Modal title="🗑️ Confirm Delete" onClose={closeModal} size="sm">
          <div className="confirm-dialog">
            <p>Delete supplier <strong>"{modal.item.name}"</strong>?</p>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>All associated deals will be orphaned.</p>
            <div className="form-actions">
              <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
              <button className="btn btn-danger" onClick={handleDelete} disabled={deleteSupplier.isPending}>
                {deleteSupplier.isPending ? 'Deleting...' : 'Delete Supplier'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
