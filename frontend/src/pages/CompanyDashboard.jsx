import { useEffect, useState } from 'react'
import api from '../services/api'

export default function CompanyDashboard() {
  const [jobs, setJobs] = useState([])
  const [form, setForm] = useState({ title: '', location: '', employment_type: 'full_time', description: '' })

  useEffect(() => {
    api.get('/jobs/company/jobs/').then(r => setJobs(r.data))
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    const companyId = localStorage.getItem('company_id')
    const res = await api.post('/jobs/', { ...form, company_id: companyId })
    alert('Job submitted for approval')
    setJobs([res.data, ...jobs])
  }

  return (
    <div className="container">
      <h2>Company Dashboard</h2>
      <form onSubmit={submit} className="card form">
        <input placeholder="Job Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
        <select value={form.employment_type} onChange={e => setForm({ ...form, employment_type: e.target.value })}>
          <option value="full_time">Full Time</option>
          <option value="part_time">Part Time</option>
          <option value="contract">Contract</option>
          <option value="internship">Internship</option>
          <option value="remote">Remote</option>
        </select>
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <button type="submit">Post Job</button>
      </form>

      <h3>My Jobs</h3>
      <ul className="list">
        {jobs.map(j => (
          <li key={j.id} className="card">
            <div className="job-title">{j.title}</div>
            <div className="meta">{j.location} • {j.employment_type}</div>
            <div className="status">{j.is_approved ? 'Approved' : 'Pending Approval'}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
