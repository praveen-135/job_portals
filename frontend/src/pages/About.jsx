import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <h1>About One Coding Academy</h1>
          <p>Empowering Africa's next generation of tech talent</p>
        </div>
      </div>

      <div className="container">
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            At One Coding Academy, we're on a mission to transform careers through world-class
            tech education. We bridge the gap between aspiring developers and thriving tech careers
            by providing intensive, practical training programs and direct connections to top employers.
          </p>
        </section>

        <section className="about-section">
          <h2>What We Do</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🎓</div>
              <h3>Intensive Training</h3>
              <p>
                Our comprehensive bootcamp programs cover in-demand technologies and frameworks,
                preparing students for real-world challenges.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💼</div>
              <h3>Career Placement</h3>
              <p>
                We connect our graduates directly with hiring companies through our exclusive
                job board and career support services.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🤝</div>
              <h3>Industry Partnerships</h3>
              <p>
                Partner with 200+ top companies actively seeking skilled developers from
                our graduate pool.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📜</div>
              <h3>Certification</h3>
              <p>
                Earn industry-recognized certificates that validate your skills and boost
                your professional credibility.
              </p>
            </div>
          </div>
        </section>

        <section className="about-section stats-section">
          <h2>Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <h3>5000+</h3>
              <p>Successful Graduates</p>
            </div>
            <div className="stat-box">
              <h3>85%</h3>
              <p>Job Placement Rate</p>
            </div>
            <div className="stat-box">
              <h3>200+</h3>
              <p>Partner Companies</p>
            </div>
            <div className="stat-box">
              <h3>50+</h3>
              <p>Countries Represented</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Why Choose Us?</h2>
          <ul className="benefits-list">
            <li>✓ Hands-on, project-based learning approach</li>
            <li>✓ Expert instructors from leading tech companies</li>
            <li>✓ Flexible learning schedules (full-time & part-time options)</li>
            <li>✓ Lifetime access to course materials and community</li>
            <li>✓ Dedicated career coaches and mentorship</li>
            <li>✓ Money-back guarantee if not satisfied</li>
            <li>✓ Affordable tuition with payment plans available</li>
            <li>✓ Active alumni network across the globe</li>
          </ul>
        </section>

        <section className="about-cta">
          <h2>Ready to Transform Your Career?</h2>
          <p>Join thousands of successful graduates building the future of technology</p>
          <div className="cta-buttons">
            <Link to="/programs" className="btn btn-secondary btn-lg">
              Explore Programs
            </Link>
            <Link to="/register" className="btn btn-outline btn-lg">
              Get Started Today
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
