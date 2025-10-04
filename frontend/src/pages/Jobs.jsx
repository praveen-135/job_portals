import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobsAPI } from '../services/api';
import './Jobs.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    job_type: '',
    experience_level: '',
    location: '',
    skills: '',
  });

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.job_type) params.job_type = filters.job_type;
      if (filters.experience_level) params.experience_level = filters.experience_level;
      if (filters.location) params.location = filters.location;
      if (filters.skills) params.skills = filters.skills;

      const response = await jobsAPI.getJobs(params);
      setJobs(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      job_type: '',
      experience_level: '',
      location: '',
      skills: '',
    });
  };

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <div className="container">
          <h1>Browse Job Opportunities</h1>
          <p>Find your dream tech job from our curated list of opportunities</p>
        </div>
      </div>

      <div className="container">
        <div className="jobs-layout">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar">
            <div className="filters-header">
              <h3>Filters</h3>
              <button onClick={clearFilters} className="clear-filters">Clear All</button>
            </div>

            <form onSubmit={handleSearch} className="filters-form">
              <div className="filter-group">
                <label>Search</label>
                <input
                  type="text"
                  name="search"
                  placeholder="Job title, company, keywords..."
                  value={filters.search}
                  onChange={handleFilterChange}
                />
              </div>

              <div className="filter-group">
                <label>Job Type</label>
                <select name="job_type" value={filters.job_type} onChange={handleFilterChange}>
                  <option value="">All Types</option>
                  <option value="full_time">Full Time</option>
                  <option value="part_time">Part Time</option>
                  <option value="contract">Contract</option>
                  <option value="internship">Internship</option>
                  <option value="remote">Remote</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Experience Level</label>
                <select name="experience_level" value={filters.experience_level} onChange={handleFilterChange}>
                  <option value="">All Levels</option>
                  <option value="entry">Entry Level</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="senior">Senior</option>
                  <option value="lead">Lead</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="City, State, Country"
                  value={filters.location}
                  onChange={handleFilterChange}
                />
              </div>

              <div className="filter-group">
                <label>Skills</label>
                <input
                  type="text"
                  name="skills"
                  placeholder="Python, React, etc."
                  value={filters.skills}
                  onChange={handleFilterChange}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                Apply Filters
              </button>
            </form>
          </aside>

          {/* Jobs List */}
          <main className="jobs-main">
            <div className="jobs-count">
              <h2>{loading ? 'Loading...' : `${jobs.length} Jobs Found`}</h2>
            </div>

            {loading ? (
              <div className="spinner"></div>
            ) : jobs.length > 0 ? (
              <div className="jobs-list">
                {jobs.map((job) => (
                  <Link to={`/jobs/${job.id}`} key={job.id} className="job-item">
                    <div className="job-item-header">
                      {job.company_logo ? (
                        <img src={job.company_logo} alt={job.company_name} className="job-company-logo" />
                      ) : (
                        <div className="job-company-logo-placeholder">
                          {job.company_name?.charAt(0) || 'C'}
                        </div>
                      )}
                      <div className="job-item-info">
                        <h3>{job.title}</h3>
                        <p className="company-name">{job.company_name}</p>
                        <div className="job-meta">
                          <span className="badge badge-blue">{job.job_type?.replace('_', ' ')}</span>
                          <span className="badge badge-yellow">{job.experience_level}</span>
                          <span className="job-location">📍 {job.location}</span>
                        </div>
                      </div>
                    </div>

                    {job.salary_min && job.salary_max && (
                      <div className="job-salary">
                        {job.salary_currency} {job.salary_min?.toLocaleString()} - {job.salary_max?.toLocaleString()}
                      </div>
                    )}

                    <div className="job-skills">
                      {job.skills_required?.split(',').slice(0, 5).map((skill, idx) => (
                        <span key={idx} className="skill-tag">{skill.trim()}</span>
                      ))}
                    </div>

                    <div className="job-footer">
                      <span className="job-date">
                        Posted {new Date(job.created_at).toLocaleDateString()}
                      </span>
                      <span className="job-views">
                        👁 {job.views_count} views
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="no-jobs">
                <h3>No jobs found</h3>
                <p>Try adjusting your filters to see more results</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
