import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { applicationsAPI, certificatesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('applications');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appsResponse, certsResponse] = await Promise.all([
        applicationsAPI.getMyApplications(),
        certificatesAPI.getMyCertificates(),
      ]);
      setApplications(appsResponse.data.results || appsResponse.data);
      setCertificates(certsResponse.data.results || certsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (applicationId) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) return;

    try {
      await applicationsAPI.withdrawApplication(applicationId);
      setApplications(applications.map(app =>
        app.id === applicationId ? { ...app, status: 'withdrawn' } : app
      ));
      alert('Application withdrawn successfully');
    } catch (error) {
      alert('Failed to withdraw application');
    }
  };

  const getStatusBadgeClass = (status) => {
    const statusMap = {
      pending: 'badge-yellow',
      reviewing: 'badge-blue',
      shortlisted: 'badge-green',
      interviewed: 'badge-blue',
      accepted: 'badge-green',
      rejected: 'badge-red',
      withdrawn: 'badge-red',
    };
    return statusMap[status] || 'badge-blue';
  };

  const stats = {
    totalApplications: applications.length,
    pending: applications.filter(app => app.status === 'pending').length,
    shortlisted: applications.filter(app => app.status === 'shortlisted').length,
    accepted: applications.filter(app => app.status === 'accepted').length,
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {user?.first_name}!</h1>
            <p>Track and manage your job applications</p>
          </div>
          <Link to="/jobs" className="btn btn-primary">
            Browse Jobs
          </Link>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.totalApplications}</h3>
            <p>Total Applications</p>
          </div>
          <div className="stat-card">
            <h3>{stats.pending}</h3>
            <p>Pending Review</p>
          </div>
          <div className="stat-card">
            <h3>{stats.shortlisted}</h3>
            <p>Shortlisted</p>
          </div>
          <div className="stat-card">
            <h3>{stats.accepted}</h3>
            <p>Accepted</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="dashboard-tabs">
          <button
            className={`tab ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            My Applications
          </button>
          <button
            className={`tab ${activeTab === 'certificates' ? 'active' : ''}`}
            onClick={() => setActiveTab('certificates')}
          >
            My Certificates
          </button>
        </div>

        {/* Content */}
        <div className="dashboard-content">
          {activeTab === 'applications' && (
            <div className="applications-section">
              {applications.length > 0 ? (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Company</th>
                        <th>Applied On</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.map((app) => (
                        <tr key={app.id}>
                          <td>
                            <Link to={`/jobs/${app.job}`} className="job-link">
                              {app.job_title}
                            </Link>
                          </td>
                          <td>{app.company_name}</td>
                          <td>{new Date(app.applied_at).toLocaleDateString()}</td>
                          <td>
                            <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                              {app.status}
                            </span>
                          </td>
                          <td>
                            {app.status === 'pending' && (
                              <button
                                onClick={() => handleWithdraw(app.id)}
                                className="btn-text-danger"
                              >
                                Withdraw
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <h3>No Applications Yet</h3>
                  <p>Start applying to jobs to see them here</p>
                  <Link to="/jobs" className="btn btn-primary">
                    Browse Jobs
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="certificates-section">
              {certificates.length > 0 ? (
                <div className="grid-3">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="certificate-card">
                      <div className="certificate-icon">🎓</div>
                      <h3>{cert.program.replace('_', ' ')}</h3>
                      <p className="cert-date">
                        Issued: {new Date(cert.issue_date).toLocaleDateString()}
                      </p>
                      <p className="cert-id">ID: {cert.certificate_id}</p>
                      {cert.is_verified && (
                        <span className="badge badge-green">✓ Verified</span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <h3>No Certificates Yet</h3>
                  <p>Complete our training programs to earn certificates</p>
                  <Link to="/programs" className="btn btn-primary">
                    View Programs
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
