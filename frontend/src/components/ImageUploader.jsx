import { useState, useRef, useCallback } from 'react'
import api from '../api/client'

/**
 * ImageUploader — drag & drop or click to browse
 * Props:
 *   images: string[]        — current list of /uploads/... paths
 *   onChange: (urls) => {}  — called when list changes
 *   maxImages?: number      — default 8
 */
export default function ImageUploader({ images = [], onChange, maxImages = 8 }) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState([]) // filenames being uploaded
  const inputRef = useRef(null)

  const uploadFile = async (file) => {
    const formData = new FormData()
    formData.append('file', file)

    const tempId = file.name + Date.now()
    setUploading(prev => [...prev, tempId])

    try {
      const { data } = await api.post('/admin/upload/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      onChange([...images, data.url])
    } catch (err) {
      const msg = err.response?.data?.detail || 'อัพโหลดไม่สำเร็จ'
      alert(`❌ ${msg}`)
    } finally {
      setUploading(prev => prev.filter(id => id !== tempId))
    }
  }

  const handleFiles = useCallback((files) => {
    const remain = maxImages - images.length
    const toUpload = Array.from(files).slice(0, remain)
    toUpload.forEach(uploadFile)
  }, [images, maxImages])

  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const onDragOver = (e) => { e.preventDefault(); setDragging(true) }
  const onDragLeave = () => setDragging(false)

  const removeImage = async (url) => {
    // Extract filename from URL like /uploads/listings/abc123.jpg
    const filename = url.split('/').pop()
    try {
      await api.delete(`/admin/upload/image/${filename}`)
    } catch {
      // If delete fails on server, still remove from UI
    }
    onChange(images.filter(u => u !== url))
  }

  const isLoading = uploading.length > 0
  const canUpload = images.length < maxImages

  return (
    <div className="image-uploader">
      {/* Current images gallery */}
      {images.length > 0 && (
        <div className="img-gallery">
          {images.map((url, i) => (
            <div key={url} className="img-thumb-wrap">
              <img src={url} alt={`รูป ${i + 1}`} className="img-thumb" />
              {i === 0 && <span className="img-thumb-badge">หลัก</span>}
              <button
                type="button"
                className="img-thumb-remove"
                onClick={() => removeImage(url)}
                title="ลบรูป"
              >✕</button>
            </div>
          ))}
          {/* Uploading placeholders */}
          {uploading.map((id) => (
            <div key={id} className="img-thumb-wrap img-thumb-loading">
              <div className="img-thumb-spinner" />
            </div>
          ))}
        </div>
      )}

      {/* Drop zone */}
      {canUpload && (
        <div
          className={`img-drop-zone ${dragging ? 'dragging' : ''} ${isLoading ? 'loading' : ''}`}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onClick={() => !isLoading && inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            style={{ display: 'none' }}
            onChange={(e) => handleFiles(e.target.files)}
          />
          {isLoading ? (
            <div className="drop-zone-content">
              <div className="drop-spinner" />
              <span>กำลังอัพโหลด {uploading.length} รูป...</span>
            </div>
          ) : (
            <div className="drop-zone-content">
              <span className="drop-icon">🖼️</span>
              <span className="drop-label">ลากรูปมาวางที่นี่ หรือ <u>คลิกเลือกไฟล์</u></span>
              <span className="drop-hint">JPEG, PNG, WEBP · ไม่เกิน 10MB/รูป · เพิ่มได้อีก {maxImages - images.length} รูป</span>
            </div>
          )}
        </div>
      )}

      {images.length >= maxImages && (
        <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', textAlign: 'center', marginTop: '0.5rem' }}>
          ✅ อัพโหลดครบ {maxImages} รูปแล้ว (ลบรูปก่อนถ้าต้องการเพิ่ม)
        </p>
      )}
    </div>
  )
}
