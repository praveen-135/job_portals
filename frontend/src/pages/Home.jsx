import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { jobsAPI, certificatesAPI } from '../services/api';
import './Home.css';

const Home = () => {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [stats] = useState({
    graduates: '5000+',
    placement: '85%',
    companies: '200+',
  });

  useEffect(() => {
    fetchFeaturedJobs();
    fetchTestimonials();
  }, []);

  const fetchFeaturedJobs = async () => {
    try {
      const response = await jobsAPI.getJobs({ featured: 'true', page_size: 6 });
      setFeaturedJobs(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching featured jobs:', error);
    }
  };

  const fetchTestimonials = async () => {
    try {
      const response = await certificatesAPI.getTestimonials();
      setTestimonials(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>{'</>'}</span> Nigeria's Leading Coding Academy
            </div>
            <h1 className="hero-title">
              Transform Your Career<br />
              with <span className="highlight">One Coding Academy</span>
            </h1>
            <p className="hero-description">
              Master in-demand tech skills through our intensive training programs and
              land your dream job. Join thousands of successful graduates building the
              future of technology in Africa.
            </p>
            <div className="hero-buttons">
              <Link to="/programs" className="btn btn-secondary">
                Explore Training Programs →
              </Link>
              <Link to="/jobs" className="btn btn-outline">
                <span>📋</span> Browse Job Openings
              </Link>
            </div>

            {/* Stats */}
            <div className="hero-stats">
              <div className="stat">
                <h3>{stats.graduates}</h3>
                <p>Graduates</p>
              </div>
              <div className="stat">
                <h3>{stats.placement}</h3>
                <p>Job Placement</p>
              </div>
              <div className="stat">
                <h3>{stats.companies}</h3>
                <p>Partner Companies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="featured-jobs">
        <div className="container">
          <div className="section-header">
            <h2>Featured Job Opportunities</h2>
            <Link to="/jobs" className="view-all">View All Jobs →</Link>
          </div>

          <div className="jobs-grid">
            {featuredJobs.slice(0, 6).map((job) => (
              <Link to={`/jobs/${job.id}`} key={job.id} className="job-card">
                <div className="job-header">
                  {job.company_logo ? (
                    <img src={job.company_logo} alt={job.company_name} className="company-logo" />
                  ) : (
                    <div className="company-logo-placeholder">
                      {job.company_name?.charAt(0) || 'C'}
                    </div>
                  )}
                  <div className="job-info">
                    <h3>{job.title}</h3>
                    <p>{job.company_name}</p>
                  </div>
                </div>
                <div className="job-details">
                  <span className="badge badge-blue">{job.job_type?.replace('_', ' ')}</span>
                  <span className="job-location">📍 {job.location}</span>
                </div>
                {job.salary_min && job.salary_max && (
                  <p className="job-salary">
                    {job.salary_currency} {job.salary_min?.toLocaleString()} - {job.salary_max?.toLocaleString()}
                  </p>
                )}
              </Link>
            ))}
          </div>

          {featuredJobs.length === 0 && (
            <p className="no-data">No featured jobs available at the moment.</p>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose One Coding Academy?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">💻</div>
              <h3>Industry-Ready Skills</h3>
              <p>Learn cutting-edge technologies and frameworks used by top companies worldwide.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">👨‍🏫</div>
              <h3>Expert Instructors</h3>
              <p>Learn from experienced professionals working at leading tech companies.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🤝</div>
              <h3>Job Placement Support</h3>
              <p>Get direct access to hiring companies and personalized career guidance.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🎓</div>
              <h3>Professional Certification</h3>
              <p>Earn recognized certificates to boost your professional credibility.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="testimonials">
          <div className="container">
            <h2>Success Stories</h2>
            <p className="section-subtitle">
              Hear from our graduates who transformed their careers
            </p>
            <div className="testimonials-grid">
              {testimonials.slice(0, 3).map((testimonial) => (
                <div key={testimonial.id} className="testimonial-card">
                  <div className="testimonial-rating">
                    {'⭐'.repeat(testimonial.rating)}
                  </div>
                  <p className="testimonial-content">"{testimonial.content}"</p>
                  <div className="testimonial-author">
                    {testimonial.student_profile_picture ? (
                      <img src={testimonial.student_profile_picture} alt={testimonial.student_name} />
                    ) : (
                      <div className="author-avatar">
                        {testimonial.student_name?.charAt(0) || 'U'}
                      </div>
                    )}
                    <div>
                      <h4>{testimonial.student_name}</h4>
                      <p>{testimonial.current_position} at {testimonial.current_company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Start Your Tech Career?</h2>
          <p>Join One Coding Academy today and transform your future</p>
          <div className="cta-buttons">
            <Link to="/register" className="btn btn-secondary btn-lg">
              Get Started Now
            </Link>
            <Link to="/about" className="btn btn-outline btn-lg">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
