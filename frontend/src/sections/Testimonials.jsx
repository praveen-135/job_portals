import { useEffect, useState } from 'react'
import api from '../services/api'

export default function Testimonials() {
  const [items, setItems] = useState([])
  useEffect(() => {
    api.get('/jobs/testimonials/').then(r => setItems(r.data))
  }, [])

  return (
    <section className="container">
      <h2>Testimonials</h2>
      <div className="grid">
        {items.map(t => (
          <div key={t.id} className="card">
            <div className="quote">“{t.quote}”</div>
            <div className="name">{t.name}</div>
            <div className="role">{t.role}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
