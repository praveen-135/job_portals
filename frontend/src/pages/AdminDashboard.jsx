import { useEffect, useState } from 'react'
import api from '../services/api'

export default function AdminDashboard() {
  const [pending, setPending] = useState([])

  const load = async () => {
    const r = await api.get('/jobs/?search=&page=1')
    setPending(r.data.filter(j => !j.is_approved))
  }

  useEffect(() => { load() }, [])

  const approve = async (jobId) => {
    await api.post(`/jobs/${jobId}/approve/`)
    await load()
  }

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <ul className="list">
        {pending.map(j => (
          <li key={j.id} className="card">
            <div>
              <div className="job-title">{j.title}</div>
              <div className="meta">{j.company?.name} • {j.location}</div>
            </div>
            <div>
              <button onClick={() => approve(j.id)}>Approve</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
