import React, { useState, useEffect } from 'react';
import { jobsAPI, applicationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const CompanyDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('jobs');
  const [showJobModal, setShowJobModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobFormData, setJobFormData] = useState({
    title: '',
    description: '',
    requirements: '',
    responsibilities: '',
    job_type: 'full_time',
    experience_level: 'entry',
    location: '',
    salary_min: '',
    salary_max: '',
    salary_currency: 'NGN',
    skills_required: '',
    benefits: '',
    application_deadline: '',
    slots_available: 1,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [jobsResponse, appsResponse] = await Promise.all([
        jobsAPI.getMyJobs(),
        applicationsAPI.getCompanyApplications(),
      ]);
      setJobs(jobsResponse.data.results || jobsResponse.data);
      setApplications(appsResponse.data.results || appsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJobFormChange = (e) => {
    const { name, value } = e.target;
    setJobFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitJob = async (e) => {
    e.preventDefault();
    try {
      if (selectedJob) {
        await jobsAPI.updateJob(selectedJob.id, jobFormData);
        alert('Job updated successfully!');
      } else {
        await jobsAPI.createJob(jobFormData);
        alert('Job posted successfully! Awaiting admin approval.');
      }
      setShowJobModal(false);
      resetJobForm();
      fetchData();
    } catch (error) {
      alert('Failed to save job. Please try again.');
    }
  };

  const handleEditJob = (job) => {
    setSelectedJob(job);
    setJobFormData({
      title: job.title,
      description: job.description,
      requirements: job.requirements,
      responsibilities: job.responsibilities,
      job_type: job.job_type,
      experience_level: job.experience_level,
      location: job.location,
      salary_min: job.salary_min || '',
      salary_max: job.salary_max || '',
      salary_currency: job.salary_currency,
      skills_required: job.skills_required,
      benefits: job.benefits || '',
      application_deadline: job.application_deadline || '',
      slots_available: job.slots_available,
    });
    setShowJobModal(true);
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;

    try {
      await jobsAPI.deleteJob(jobId);
      setJobs(jobs.filter(job => job.id !== jobId));
      alert('Job deleted successfully');
    } catch (error) {
      alert('Failed to delete job');
    }
  };

  const handleUpdateApplicationStatus = async (appId, status) => {
    try {
      await applicationsAPI.updateApplicationStatus(appId, { status });
      setApplications(applications.map(app =>
        app.id === appId ? { ...app, status } : app
      ));
      alert('Application status updated');
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const resetJobForm = () => {
    setJobFormData({
      title: '',
      description: '',
      requirements: '',
      responsibilities: '',
      job_type: 'full_time',
      experience_level: 'entry',
      location: '',
      salary_min: '',
      salary_max: '',
      salary_currency: 'NGN',
      skills_required: '',
      benefits: '',
      application_deadline: '',
      slots_available: 1,
    });
    setSelectedJob(null);
  };

  const getStatusBadgeClass = (status) => {
    const statusMap = {
      draft: 'badge-gray',
      pending: 'badge-yellow',
      approved: 'badge-green',
      rejected: 'badge-red',
      closed: 'badge-gray',
    };
    return statusMap[status] || 'badge-blue';
  };

  const stats = {
    totalJobs: jobs.length,
    activeJobs: jobs.filter(job => job.status === 'approved').length,
    pendingJobs: jobs.filter(job => job.status === 'pending').length,
    totalApplications: applications.length,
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
            <h1>Company Dashboard</h1>
            <p>{user?.company_name}</p>
          </div>
          <button onClick={() => { resetJobForm(); setShowJobModal(true); }} className="btn btn-primary">
            Post New Job
          </button>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.totalJobs}</h3>
            <p>Total Jobs Posted</p>
          </div>
          <div className="stat-card">
            <h3>{stats.activeJobs}</h3>
            <p>Active Jobs</p>
          </div>
          <div className="stat-card">
            <h3>{stats.pendingJobs}</h3>
            <p>Pending Approval</p>
          </div>
          <div className="stat-card">
            <h3>{stats.totalApplications}</h3>
            <p>Total Applications</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="dashboard-tabs">
          <button
            className={`tab ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            My Jobs
          </button>
          <button
            className={`tab ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            Applications
          </button>
        </div>

        {/* Content */}
        <div className="dashboard-content">
          {activeTab === 'jobs' && (
            <div className="jobs-section">
              {jobs.length > 0 ? (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Status</th>
                        <th>Applications</th>
                        <th>Views</th>
                        <th>Posted</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {jobs.map((job) => (
                        <tr key={job.id}>
                          <td>{job.title}</td>
                          <td>
                            <span className={`badge ${getStatusBadgeClass(job.status)}`}>
                              {job.status}
                            </span>
                          </td>
                          <td>{job.applicants_count || 0}</td>
                          <td>{job.views_count}</td>
                          <td>{new Date(job.created_at).toLocaleDateString()}</td>
                          <td>
                            <div className="action-buttons">
                              <button onClick={() => handleEditJob(job)} className="btn-text-primary">
                                Edit
                              </button>
                              <button onClick={() => handleDeleteJob(job.id)} className="btn-text-danger">
                                Delete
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
                  <h3>No Jobs Posted Yet</h3>
                  <p>Start posting jobs to attract qualified candidates</p>
                  <button onClick={() => setShowJobModal(true)} className="btn btn-primary">
                    Post Your First Job
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="applications-section">
              {applications.length > 0 ? (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Applicant</th>
                        <th>Job Title</th>
                        <th>Applied On</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.map((app) => (
                        <tr key={app.id}>
                          <td>{app.applicant_details?.first_name} {app.applicant_details?.last_name}</td>
                          <td>{app.job_details?.title}</td>
                          <td>{new Date(app.applied_at).toLocaleDateString()}</td>
                          <td>
                            <select
                              value={app.status}
                              onChange={(e) => handleUpdateApplicationStatus(app.id, e.target.value)}
                              className="status-select"
                            >
                              <option value="pending">Pending</option>
                              <option value="reviewing">Reviewing</option>
                              <option value="shortlisted">Shortlisted</option>
                              <option value="interviewed">Interviewed</option>
                              <option value="accepted">Accepted</option>
                              <option value="rejected">Rejected</option>
                            </select>
                          </td>
                          <td>
                            <a
                              href={app.resume}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-text-primary"
                            >
                              View Resume
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <h3>No Applications Yet</h3>
                  <p>Applications will appear here once candidates apply</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Job Modal */}
      {showJobModal && (
        <div className="modal-overlay" onClick={() => setShowJobModal(false)}>
          <div className="modal modal-large" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowJobModal(false)}>×</button>
            <h2>{selectedJob ? 'Edit Job' : 'Post New Job'}</h2>
            
            <form onSubmit={handleSubmitJob}>
              <div className="form-row">
                <div className="form-group">
                  <label>Job Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={jobFormData.title}
                    onChange={handleJobFormChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={jobFormData.location}
                    onChange={handleJobFormChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Job Type *</label>
                  <select name="job_type" value={jobFormData.job_type} onChange={handleJobFormChange} required>
                    <option value="full_time">Full Time</option>
                    <option value="part_time">Part Time</option>
                    <option value="contract">Contract</option>
                    <option value="internship">Internship</option>
                    <option value="remote">Remote</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Experience Level *</label>
                  <select name="experience_level" value={jobFormData.experience_level} onChange={handleJobFormChange} required>
                    <option value="entry">Entry Level</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="senior">Senior</option>
                    <option value="lead">Lead</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  rows="4"
                  value={jobFormData.description}
                  onChange={handleJobFormChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Responsibilities *</label>
                <textarea
                  name="responsibilities"
                  rows="4"
                  value={jobFormData.responsibilities}
                  onChange={handleJobFormChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Requirements *</label>
                <textarea
                  name="requirements"
                  rows="4"
                  value={jobFormData.requirements}
                  onChange={handleJobFormChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Required Skills (comma-separated) *</label>
                <input
                  type="text"
                  name="skills_required"
                  placeholder="Python, React, Node.js"
                  value={jobFormData.skills_required}
                  onChange={handleJobFormChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Min Salary</label>
                  <input
                    type="number"
                    name="salary_min"
                    value={jobFormData.salary_min}
                    onChange={handleJobFormChange}
                  />
                </div>

                <div className="form-group">
                  <label>Max Salary</label>
                  <input
                    type="number"
                    name="salary_max"
                    value={jobFormData.salary_max}
                    onChange={handleJobFormChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Benefits</label>
                <textarea
                  name="benefits"
                  rows="3"
                  value={jobFormData.benefits}
                  onChange={handleJobFormChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Application Deadline</label>
                  <input
                    type="date"
                    name="application_deadline"
                    value={jobFormData.application_deadline}
                    onChange={handleJobFormChange}
                  />
                </div>

                <div className="form-group">
                  <label>Slots Available</label>
                  <input
                    type="number"
                    name="slots_available"
                    min="1"
                    value={jobFormData.slots_available}
                    onChange={handleJobFormChange}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowJobModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {selectedJob ? 'Update Job' : 'Post Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyDashboard;
