import { useEffect, useState } from 'react'
import api from '../services/api'

export default function ApplyModal({ jobId, onClose, onSuccess }) {
  const [open, setOpen] = useState(false)
  const [cover, setCover] = useState('')

  useEffect(() => {
    setOpen(!!jobId)
  }, [jobId])

  const submit = async (e) => {
    e.preventDefault()
    if (!jobId) return
    const res = await api.post('/jobs/apply/', { job: jobId, cover_letter: cover })
    onSuccess?.(res.data)
    onClose?.()
    setCover('')
  }

  if (!open) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Apply to Job</h3>
        <form onSubmit={submit} className="form">
          <textarea placeholder="Cover letter" value={cover} onChange={e => setCover(e.target.value)} />
          <div className="modal-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-blue">Submit Application</button>
          </div>
        </form>
      </div>
    </div>
  )
}
