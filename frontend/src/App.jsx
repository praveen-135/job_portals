import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import './App.css'
import { useEffect, useState } from 'react'

import HomePage from './pages/HomePage'
import JobsPage from './pages/JobsPage'
import CompanyDashboard from './pages/CompanyDashboard'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import AuthBar from './components/AuthBar'

function App() {
  return (
    <div className="app-root">
      <Navbar />
      <AuthBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/company" element={<CompanyDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
      <Footer />
    </div>
  )
}

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">One Coding Academy</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/company">Company</Link>
        <Link to="/student">Student</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div>© {new Date().getFullYear()} One Coding Academy</div>
    </footer>
  )
}

export default App
