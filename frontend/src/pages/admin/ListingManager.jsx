import { useState } from 'react'
import Modal from '../../components/Modal'
import ImageUploader from '../../components/ImageUploader'
import { useAdminListings, useAdminSuppliers, useCreateListing, useUpdateListing, useDeleteListing } from '../../api/hooks'
import { useToast } from '../../stores/toast'

const EMPTY = {
  title: '',
  type: 'tour',
  destination_city: '',
  destination_country: 'Uzbekistan',
  price_amount: '',
  price_per: 'person',
  price_currency: 'USD',
  description: '',
  duration_days: '',
  highlights: '',
  inclusions: '',
  exclusions: '',
  images: [],          // array of /uploads/... paths
  supplier_id: '',
  status: 'draft',
  source: 'manual',
}

const SOURCE_LABEL = {
  direct_deal: '🤝 จาก Deal',
  ota_api: '🌐 OTA API',
  manual: '👤 Manual',
}

export default function ListingManager() {
  const { data: listings, isLoading } = useAdminListings()
  const { data: suppliers } = useAdminSuppliers()
  const createListing = useCreateListing()
  const updateListing = useUpdateListing()
  const deleteListing = useDeleteListing()
  const { addToast } = useToast()

  const [modal, setModal] = useState(null) // null | { mode: 'add'|'edit'|'delete', item?: {} }
  const [form, setForm] = useState(EMPTY)
  const [filter, setFilter] = useState('')

  const openAdd = () => { setForm(EMPTY); setModal({ mode: 'add' }) }
  const openEdit = (item) => {
    setForm({
      title: item.title || '',
      type: item.type || 'tour',
      destination_city: item.destination_city || '',
      destination_country: item.destination_country || '',
      price_amount: item.price_amount || '',
      price_per: item.price_per || 'person',
      price_currency: item.price_currency || 'USD',
      description: item.description || '',
      duration_days: item.duration_days || '',
      highlights: Array.isArray(item.highlights) ? item.highlights.join(', ') : (item.highlights || ''),
      inclusions: Array.isArray(item.inclusions) ? item.inclusions.join(', ') : (item.inclusions || ''),
      exclusions: Array.isArray(item.exclusions) ? item.exclusions.join(', ') : (item.exclusions || ''),
      images: Array.isArray(item.images) ? item.images : [],
      supplier_id: item.supplier_id || '',
      status: item.status || 'draft',
      source: item.source || 'manual',
    })
    setModal({ mode: 'edit', item })
  }
  const openDelete = (item) => setModal({ mode: 'delete', item })
  const closeModal = () => setModal(null)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const splitList = (str) => str ? str.split(/[\n,]+/).map(s => s.trim()).filter(Boolean) : []

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      title: form.title,
      type: form.type,
      destination_city: form.destination_city,
      destination_country: form.destination_country,
      price_amount: parseFloat(form.price_amount),
      price_per: form.price_per,
      price_currency: form.price_currency,
      description: form.description || form.title,
      duration_days: form.duration_days ? parseInt(form.duration_days) : null,
      highlights: splitList(form.highlights),
      inclusions: splitList(form.inclusions),
      exclusions: splitList(form.exclusions),
      images: form.images,  // already an array of /uploads/... paths
      supplier_id: form.supplier_id ? parseInt(form.supplier_id) : null,
      status: form.status,
      source: form.source || 'manual',
    }

    if (modal.mode === 'add') {
      createListing.mutate(payload, {
        onSuccess: () => { addToast('✅ Listing created'); closeModal() },
        onError: (e) => addToast(e.response?.data?.detail || 'Create failed', 'error'),
      })
    } else {
      updateListing.mutate({ id: modal.item.id, ...payload }, {
        onSuccess: () => { addToast('✅ Listing updated'); closeModal() },
        onError: (e) => addToast(e.response?.data?.detail || 'Update failed', 'error'),
      })
    }
  }

  const handleDelete = () => {
    deleteListing.mutate(modal.item.id, {
      onSuccess: () => { addToast('Listing deleted'); closeModal() },
      onError: (e) => addToast(e.response?.data?.detail || 'Delete failed', 'error'),
    })
  }

  const filtered = listings?.filter(l =>
    !filter ||
    l.title.toLowerCase().includes(filter.toLowerCase()) ||
    l.destination_city?.toLowerCase().includes(filter.toLowerCase()) ||
    l.destination_country?.toLowerCase().includes(filter.toLowerCase())
  ) || []

  if (isLoading) return <div className="loading"><div className="spinner" /></div>

  return (
    <div className="fade-in">
      <div className="admin-header">
        <div>
          <h1>📋 Listing Manager</h1>
          <span style={{ color: 'var(--gray-400)' }}>{listings?.length || 0} listings</span>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <input
            className="search-input" placeholder="🔍 Search..."
            value={filter} onChange={e => setFilter(e.target.value)}
            style={{ width: 200 }}
          />
          <button className="btn btn-primary" onClick={openAdd}>+ Add Listing</button>
        </div>
      </div>

      {/* Source legend */}
      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem', fontSize: '0.8rem', color: 'var(--gray-400)' }}>
        <span>ที่มา: </span>
        <span>🤖 AI — สร้างจาก Deal Pipeline</span>
        <span>👤 Manual — Admin เพิ่มเอง</span>
        <span>🌐 OTA API — ดึงจาก Booking.com</span>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>รูป</th>
            <th>ชื่อ Listing</th>
            <th>Type</th>
            <th>ปลายทาง</th>
            <th>ราคา</th>
            <th>ที่มา</th>
            <th>Status</th>
            <th>Rating</th>
            <th style={{ textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(l => (
            <tr key={l.id}>
              <td>
                {l.images?.[0]
                  ? <img src={l.images[0]} alt="" style={{ width: 48, height: 36, objectFit: 'cover', borderRadius: 6, border: '1px solid rgba(255,255,255,0.1)' }} onError={e => { e.target.style.display='none' }} />
                  : <div style={{ width: 48, height: 36, borderRadius: 6, background: 'rgba(255,255,255,0.05)', display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.2rem' }}>🏔️</div>
                }
              </td>
              <td style={{ fontWeight: 600, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {l.title}
              </td>
              <td><span className={`status-badge status-${l.type === 'tour' ? 'active' : 'draft'}`}>{l.type}</span></td>
              <td>{l.destination_city}, {l.destination_country}</td>
              <td style={{ color: 'var(--gold)', fontWeight: 700 }}>${l.price_amount}/{l.price_per}</td>
              <td style={{ fontSize: '0.8rem' }}>{SOURCE_LABEL[l.source] || l.source}</td>
              <td><span className={`status-badge status-${l.status}`}>{l.status}</span></td>
              <td>{l.rating > 0 ? `⭐ ${l.rating}` : '—'}</td>
              <td style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center' }}>
                  <button className="btn-icon btn-edit" onClick={() => openEdit(l)} title="Edit">✏️</button>
                  <button className="btn-icon btn-delete" onClick={() => openDelete(l)} title="Delete">🗑️</button>
                </div>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan={9} style={{ textAlign: 'center', color: 'var(--gray-500)', padding: '3rem' }}>
              ยังไม่มี listing — กด "+ Add Listing" หรือ Generate Listing จาก Deal Pipeline
            </td></tr>
          )}
        </tbody>
      </table>

      {/* ══════════ Add / Edit Modal ══════════ */}
      {(modal?.mode === 'add' || modal?.mode === 'edit') && (
        <Modal
          title={modal.mode === 'add' ? '➕ Add New Listing' : `✏️ Edit — ${modal.item?.title}`}
          onClose={closeModal} size="lg"
        >
          <form onSubmit={handleSubmit} className="form-grid">

            {/* Basic Info */}
            <div className="form-section-title">📝 ข้อมูลพื้นฐาน</div>

            <div className="form-group">
              <label>ชื่อ Listing *</label>
              <input name="title" value={form.title} onChange={handleChange} required
                placeholder="เช่น Samarkand Heritage Tour — 3 Days" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>ประเภท *</label>
                <select name="type" value={form.type} onChange={handleChange} required>
                  <option value="tour">🏕️ Tour</option>
                  <option value="hotel">🏨 Hotel</option>
                  <option value="package">📦 Package</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="draft">⬜ Draft</option>
                  <option value="active">✅ Active (เผยแพร่)</option>
                  <option value="paused">⏸️ Paused</option>
                  <option value="archived">📦 Archived</option>
                </select>
              </div>
              <div className="form-group">
                <label>Supplier (ถ้ามี)</label>
                <select name="supplier_id" value={form.supplier_id} onChange={handleChange}>
                  <option value="">— ไม่ระบุ —</option>
                  {suppliers?.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.city})</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Location */}
            <div className="form-section-title">📍 ปลายทาง</div>
            <div className="form-row">
              <div className="form-group">
                <label>เมือง *</label>
                <input name="destination_city" value={form.destination_city} onChange={handleChange} required
                  placeholder="Samarkand" />
              </div>
              <div className="form-group">
                <label>ประเทศ *</label>
                <input name="destination_country" value={form.destination_country} onChange={handleChange} required
                  placeholder="Uzbekistan" />
              </div>
            </div>

            {/* Pricing */}
            <div className="form-section-title">💰 ราคา</div>
            <div className="form-row">
              <div className="form-group">
                <label>ราคา (USD) *</label>
                <input name="price_amount" type="number" min="0" step="0.01"
                  value={form.price_amount} onChange={handleChange} required placeholder="150" />
              </div>
              <div className="form-group">
                <label>หน่วย</label>
                <select name="price_per" value={form.price_per} onChange={handleChange}>
                  <option value="person">Per Person</option>
                  <option value="night">Per Night</option>
                  <option value="trip">Per Trip (ทั้งกลุ่ม)</option>
                </select>
              </div>
              <div className="form-group">
                <label>ระยะเวลา (วัน)</label>
                <input name="duration_days" type="number" min="1"
                  value={form.duration_days} onChange={handleChange} placeholder="3" />
              </div>
            </div>

            {/* Description */}
            <div className="form-section-title">📄 รายละเอียด</div>
            <div className="form-group">
              <label>คำอธิบาย</label>
              <textarea name="description" value={form.description} onChange={handleChange}
                rows={4} placeholder="อธิบาย experience นี้ให้ลูกค้าเข้าใจและอยากจอง..." />
            </div>

            <div className="form-group">
              <label>Highlights (คั่นด้วย comma หรือขึ้นบรรทัดใหม่)</label>
              <textarea name="highlights" value={form.highlights} onChange={handleChange}
                rows={2} placeholder="UNESCO Heritage Sites, Local cuisine, Expert English guide" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>รวมอยู่ใน Package (Inclusions)</label>
                <textarea name="inclusions" value={form.inclusions} onChange={handleChange}
                  rows={2} placeholder="Hotel, Breakfast, Transportation, Guide" />
              </div>
              <div className="form-group">
                <label>ไม่รวม (Exclusions)</label>
                <textarea name="exclusions" value={form.exclusions} onChange={handleChange}
                  rows={2} placeholder="International flights, Visa, Personal expenses" />
              </div>
            </div>

            {/* Images */}
            <div className="form-section-title">🖼️ รูปภาพ</div>
            <ImageUploader
              images={form.images}
              onChange={(urls) => setForm(f => ({ ...f, images: urls }))}
              maxImages={8}
            />

            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={closeModal}>ยกเลิก</button>
              <button type="submit" className="btn btn-primary"
                disabled={createListing.isPending || updateListing.isPending}>
                {createListing.isPending || updateListing.isPending
                  ? 'กำลังบันทึก...'
                  : modal.mode === 'add' ? '✅ สร้าง Listing' : '✅ บันทึก'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* ══════════ Delete Confirm ══════════ */}
      {modal?.mode === 'delete' && (
        <Modal title="🗑️ ยืนยันการลบ" onClose={closeModal} size="sm">
          <div className="confirm-dialog">
            <p>ลบ listing <strong>"{modal.item?.title}"</strong> ใช่ไหม?</p>
            {modal.item?.source === 'direct_deal' && (
              <p style={{ color: 'var(--orange)', fontSize: '0.875rem' }}>
                ⚠️ Listing นี้มาจาก Deal Pipeline — Deal จะยังคงอยู่แต่ listing จะหายไป
              </p>
            )}
            <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>ไม่สามารถกู้คืนได้</p>
            <div className="form-actions">
              <button className="btn btn-ghost" onClick={closeModal}>ยกเลิก</button>
              <button className="btn btn-danger" onClick={handleDelete} disabled={deleteListing.isPending}>
                {deleteListing.isPending ? 'กำลังลบ...' : '🗑️ ลบ Listing'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
