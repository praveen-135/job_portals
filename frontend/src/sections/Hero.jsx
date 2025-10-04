import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="badge">Nigeria's Leading Coding Academy</span>
        <h1 className="hero-title">Transform Your Career with <span className="highlight">One Coding Academy</span></h1>
        <p className="hero-sub">Master in-demand tech skills through intensive programs and land your dream job.</p>
        <div className="hero-actions">
          <Link className="btn btn-yellow" to="/programs">Explore Training Programs</Link>
          <Link className="btn btn-blue" to="/jobs">Browse Job Openings</Link>
        </div>
        <div className="stats">
          <Stat number="5000+" label="Graduates"/>
          <Stat number="85%" label="Job Placement"/>
          <Stat number="200+" label="Partner Companies"/>
        </div>
      </div>
    </section>
  )
}

function Stat({ number, label }) {
  return (
    <div className="stat">
      <div className="stat-number">{number}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}
