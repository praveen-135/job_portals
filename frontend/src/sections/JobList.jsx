import { useEffect, useState } from 'react'
import api from '../services/api'
import ApplyModal from './ApplyModal'

export default function JobList() {
  const [jobs, setJobs] = useState([])
  const [q, setQ] = useState('')
  const [type, setType] = useState('')
  const [location, setLocation] = useState('')
  const [openJobId, setOpenJobId] = useState(null)

  const load = async () => {
    const params = new URLSearchParams()
    if (q) params.set('search', q)
    if (type) params.set('type', type)
    if (location) params.set('location', location)
    const res = await api.get(`/jobs/approved/?${params.toString()}`)
    setJobs(res.data)
  }

  useEffect(() => { load() }, [])

  return (
    <section className="container">
      <div className="filters card">
        <input placeholder="Search jobs" value={q} onChange={e => setQ(e.target.value)} />
        <input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} />
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="full_time">Full Time</option>
          <option value="part_time">Part Time</option>
          <option value="contract">Contract</option>
          <option value="internship">Internship</option>
          <option value="remote">Remote</option>
        </select>
        <button onClick={load}>Search</button>
      </div>

      <ApplyModal jobId={openJobId} onClose={() => setOpenJobId(null)} onSuccess={() => {}} />

      <ul className="list">
        {jobs.map(j => (
          <li key={j.id} className="card">
            <div>
              <div className="job-title">{j.title}</div>
              <div className="meta">{j.company?.name} • {j.location} • {j.employment_type}</div>
            </div>
            <div>
              <button onClick={() => setOpenJobId(j.id)} className="btn btn-blue">Apply</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
