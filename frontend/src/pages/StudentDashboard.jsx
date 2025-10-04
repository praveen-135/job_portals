import { useEffect, useState } from 'react'
import api from '../services/api'
import ApplyModal from '../sections/ApplyModal'

export default function StudentDashboard() {
  const [apps, setApps] = useState([])
  const [openJobId, setOpenJobId] = useState(null)

  useEffect(() => {
    api.get('/jobs/my/applications/').then(r => setApps(r.data))
  }, [])

  return (
    <div className="container">
      <h2>Student Dashboard</h2>
      <ApplyModal jobId={openJobId} onClose={() => setOpenJobId(null)} onSuccess={(a)=> setApps([a, ...apps])} />
      <ul className="list">
        {apps.map(a => (
          <li key={a.id} className="card">
            <div className="job-title">{a.job?.title || 'Job'}</div>
            <div className="meta">Status: {a.status}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
