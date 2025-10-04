import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobsAPI, applicationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './JobDetail.css';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isStudent } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationData, setApplicationData] = useState({
    cover_letter: '',
    resume: null,
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchJobDetail();
  }, [id]);

  const fetchJobDetail = async () => {
    try {
      const response = await jobsAPI.getJob(id);
      setJob(response.data);
    } catch (error) {
      console.error('Error fetching job:', error);
      setMessage({ type: 'error', text: 'Failed to load job details' });
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/jobs/${id}` } });
      return;
    }
    if (!isStudent) {
      setMessage({ type: 'error', text: 'Only students can apply for jobs' });
      return;
    }
    setShowApplicationModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setApplicationData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setApplicationData(prev => ({ ...prev, resume: e.target.files[0] }));
  };

  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });

    try {
      const formData = new FormData();
      formData.append('job', id);
      formData.append('cover_letter', applicationData.cover_letter);
      if (applicationData.resume) {
        formData.append('resume', applicationData.resume);
      }

      await applicationsAPI.apply(formData);
      setMessage({ type: 'success', text: 'Application submitted successfully!' });
      setShowApplicationModal(false);
      setApplicationData({ cover_letter: '', resume: null });
      
      setTimeout(() => {
        navigate('/student-dashboard');
      }, 2000);
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.error || 'Failed to submit application. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <h2>Job not found</h2>
      </div>
    );
  }

  return (
    <div className="job-detail-page">
      <div className="container">
        {message.text && (
          <div className={`${message.type}-message`}>{message.text}</div>
        )}

        <div className="job-detail-layout">
          <main className="job-detail-main">
            <div className="job-header-section">
              <div className="job-company-info">
                {job.company_details?.company_logo ? (
                  <img 
                    src={job.company_details.company_logo} 
                    alt={job.company_details.company_name} 
                    className="company-logo-large" 
                  />
                ) : (
                  <div className="company-logo-large-placeholder">
                    {job.company_details?.company_name?.charAt(0) || 'C'}
                  </div>
                )}
                <div>
                  <h1>{job.title}</h1>
                  <p className="company-name-large">{job.company_details?.company_name}</p>
                  <div className="job-meta-info">
                    <span className="badge badge-blue">{job.job_type?.replace('_', ' ')}</span>
                    <span className="badge badge-yellow">{job.experience_level}</span>
                    <span>📍 {job.location}</span>
                    <span>👁 {job.views_count} views</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="job-section">
              <h2>Job Description</h2>
              <p className="job-text">{job.description}</p>
            </div>

            <div className="job-section">
              <h2>Responsibilities</h2>
              <p className="job-text">{job.responsibilities}</p>
            </div>

            <div className="job-section">
              <h2>Requirements</h2>
              <p className="job-text">{job.requirements}</p>
            </div>

            <div className="job-section">
              <h2>Required Skills</h2>
              <div className="skills-list">
                {job.skills_required?.split(',').map((skill, idx) => (
                  <span key={idx} className="skill-badge">{skill.trim()}</span>
                ))}
              </div>
            </div>

            {job.benefits && (
              <div className="job-section">
                <h2>Benefits</h2>
                <p className="job-text">{job.benefits}</p>
              </div>
            )}

            <div className="job-section">
              <h2>About {job.company_details?.company_name}</h2>
              <p className="job-text">{job.company_details?.company_description || 'No description available'}</p>
              {job.company_details?.company_website && (
                <a 
                  href={job.company_details.company_website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="company-website"
                >
                  Visit Company Website →
                </a>
              )}
            </div>
          </main>

          <aside className="job-detail-sidebar">
            <div className="sidebar-card">
              <button onClick={handleApply} className="btn btn-primary btn-block">
                Apply Now
              </button>

              <div className="job-details-list">
                {job.salary_min && job.salary_max && (
                  <div className="detail-item">
                    <strong>Salary Range</strong>
                    <p>{job.salary_currency} {job.salary_min?.toLocaleString()} - {job.salary_max?.toLocaleString()}</p>
                  </div>
                )}

                <div className="detail-item">
                  <strong>Job Type</strong>
                  <p>{job.job_type?.replace('_', ' ')}</p>
                </div>

                <div className="detail-item">
                  <strong>Experience Level</strong>
                  <p>{job.experience_level}</p>
                </div>

                <div className="detail-item">
                  <strong>Location</strong>
                  <p>{job.location}</p>
                </div>

                {job.application_deadline && (
                  <div className="detail-item">
                    <strong>Application Deadline</strong>
                    <p>{new Date(job.application_deadline).toLocaleDateString()}</p>
                  </div>
                )}

                <div className="detail-item">
                  <strong>Posted On</strong>
                  <p>{new Date(job.created_at).toLocaleDateString()}</p>
                </div>

                <div className="detail-item">
                  <strong>Applicants</strong>
                  <p>{job.applicants_count || 0} applications</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Application Modal */}
      {showApplicationModal && (
        <div className="modal-overlay" onClick={() => setShowApplicationModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowApplicationModal(false)}>
              ×
            </button>
            <h2>Apply for {job.title}</h2>
            
            <form onSubmit={handleSubmitApplication}>
              <div className="form-group">
                <label>Cover Letter *</label>
                <textarea
                  name="cover_letter"
                  rows="8"
                  placeholder="Tell us why you're a great fit for this position..."
                  value={applicationData.cover_letter}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Upload Resume *</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  required
                />
                <small>Accepted formats: PDF, DOC, DOCX</small>
              </div>

              <div className="modal-actions">
                <button 
                  type="button" 
                  className="btn btn-outline"
                  onClick={() => setShowApplicationModal(false)}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
