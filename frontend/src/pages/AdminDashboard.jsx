import React, { useState, useEffect } from 'react';
import { jobsAPI } from '../services/api';
import './Dashboard.css';

const AdminDashboard = () => {
  const [pendingJobs, setPendingJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [jobsResponse, statsResponse] = await Promise.all([
        jobsAPI.getPendingJobs(),
        jobsAPI.getJobStats(),
      ]);
      setPendingJobs(jobsResponse.data.results || jobsResponse.data);
      setStats(statsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (jobId) => {
    if (!window.confirm('Are you sure you want to approve this job?')) return;

    try {
      await jobsAPI.approveJob(jobId, 'approve', '');
      setPendingJobs(pendingJobs.filter(job => job.id !== jobId));
      alert('Job approved successfully');
      fetchData(); // Refresh stats
    } catch (error) {
      alert('Failed to approve job');
    }
  };

  const handleReject = async (jobId) => {
    const reason = window.prompt('Please provide a reason for rejection:');
    if (!reason) return;

    try {
      await jobsAPI.approveJob(jobId, 'reject', reason);
      setPendingJobs(pendingJobs.filter(job => job.id !== jobId));
      alert('Job rejected');
      fetchData(); // Refresh stats
    } catch (error) {
      alert('Failed to reject job');
    }
  };

  const viewJobDetails = (job) => {
    setSelectedJob(job);
    setShowDetailModal(true);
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
            <h1>Admin Dashboard</h1>
            <p>Manage job postings and platform content</p>
          </div>
        </div>

        {/* Stats */}
        {stats && (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{stats.total_jobs}</h3>
              <p>Total Jobs</p>
            </div>
            <div className="stat-card">
              <h3>{stats.approved_jobs}</h3>
              <p>Approved Jobs</p>
            </div>
            <div className="stat-card">
              <h3>{stats.pending_jobs}</h3>
              <p>Pending Approval</p>
            </div>
            <div className="stat-card">
              <h3>{stats.total_applications}</h3>
              <p>Total Applications</p>
            </div>
          </div>
        )}

        {/* Pending Jobs */}
        <div className="dashboard-content">
          <h2>Pending Job Approvals</h2>
          {pendingJobs.length > 0 ? (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Company</th>
                    <th>Job Type</th>
                    <th>Location</th>
                    <th>Posted On</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingJobs.map((job) => (
                    <tr key={job.id}>
                      <td>{job.title}</td>
                      <td>{job.company_name}</td>
                      <td>
                        <span className="badge badge-blue">
                          {job.job_type?.replace('_', ' ')}
                        </span>
                      </td>
                      <td>{job.location}</td>
                      <td>{new Date(job.created_at).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => viewJobDetails(job)}
                            className="btn-text-primary"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleApprove(job.id)}
                            className="btn-text-success"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(job.id)}
                            className="btn-text-danger"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <h3>No Pending Jobs</h3>
              <p>All jobs have been reviewed</p>
            </div>
          )}
        </div>
      </div>

      {/* Job Detail Modal */}
      {showDetailModal && selectedJob && (
        <div className="modal-overlay" onClick={() => setShowDetailModal(false)}>
          <div className="modal modal-large" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowDetailModal(false)}>×</button>
            <h2>{selectedJob.title}</h2>
            
            <div className="job-detail-modal">
              <div className="detail-section">
                <strong>Company:</strong>
                <p>{selectedJob.company_name}</p>
              </div>

              <div className="detail-section">
                <strong>Job Type:</strong>
                <p>{selectedJob.job_type?.replace('_', ' ')}</p>
              </div>

              <div className="detail-section">
                <strong>Experience Level:</strong>
                <p>{selectedJob.experience_level}</p>
              </div>

              <div className="detail-section">
                <strong>Location:</strong>
                <p>{selectedJob.location}</p>
              </div>

              <div className="detail-section">
                <strong>Description:</strong>
                <p>{selectedJob.description}</p>
              </div>

              <div className="detail-section">
                <strong>Requirements:</strong>
                <p>{selectedJob.requirements}</p>
              </div>

              <div className="detail-section">
                <strong>Responsibilities:</strong>
                <p>{selectedJob.responsibilities}</p>
              </div>

              <div className="detail-section">
                <strong>Skills Required:</strong>
                <p>{selectedJob.skills_required}</p>
              </div>

              <div className="modal-actions">
                <button
                  onClick={() => {
                    handleApprove(selectedJob.id);
                    setShowDetailModal(false);
                  }}
                  className="btn btn-primary"
                >
                  Approve Job
                </button>
                <button
                  onClick={() => {
                    handleReject(selectedJob.id);
                    setShowDetailModal(false);
                  }}
                  className="btn btn-outline"
                >
                  Reject Job
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
