import React from 'react';
import { Link } from 'react-router-dom';
import './Programs.css';

const Programs = () => {
  const programs = [
    {
      id: 1,
      title: 'Web Development',
      icon: '💻',
      duration: '6 months',
      level: 'Beginner to Advanced',
      description: 'Master full-stack web development with React, Node.js, and modern frameworks.',
      skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'REST APIs'],
    },
    {
      id: 2,
      title: 'Data Science',
      icon: '📊',
      duration: '6 months',
      level: 'Intermediate',
      description: 'Learn data analysis, machine learning, and AI with Python and industry tools.',
      skills: ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'TensorFlow', 'SQL'],
    },
    {
      id: 3,
      title: 'Mobile Development',
      icon: '📱',
      duration: '5 months',
      level: 'Beginner to Advanced',
      description: 'Build native and cross-platform mobile apps for iOS and Android.',
      skills: ['React Native', 'Flutter', 'Dart', 'Mobile UI/UX', 'Firebase', 'App Store'],
    },
    {
      id: 4,
      title: 'UI/UX Design',
      icon: '🎨',
      duration: '4 months',
      level: 'Beginner',
      description: 'Design beautiful, user-friendly interfaces and experiences.',
      skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Wireframing', 'Design Systems'],
    },
    {
      id: 5,
      title: 'Cybersecurity',
      icon: '🔒',
      duration: '6 months',
      level: 'Intermediate to Advanced',
      description: 'Protect systems and networks from cyber threats and attacks.',
      skills: ['Network Security', 'Ethical Hacking', 'Penetration Testing', 'Cryptography', 'Security Tools'],
    },
    {
      id: 6,
      title: 'Cloud Computing',
      icon: '☁️',
      duration: '5 months',
      level: 'Intermediate',
      description: 'Master cloud platforms and DevOps practices for modern infrastructure.',
      skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'CI/CD', 'Infrastructure as Code'],
    },
  ];

  return (
    <div className="programs-page">
      <div className="programs-hero">
        <div className="container">
          <h1>Our Training Programs</h1>
          <p>Choose from our industry-leading bootcamps designed to launch your tech career</p>
        </div>
      </div>

      <div className="container">
        <section className="programs-intro">
          <h2>What You'll Get</h2>
          <div className="benefits-grid">
            <div className="benefit">
              <div className="benefit-icon">📚</div>
              <h3>Comprehensive Curriculum</h3>
              <p>Industry-aligned content updated regularly</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">👨‍🏫</div>
              <h3>Expert Mentorship</h3>
              <p>Learn from experienced professionals</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">💼</div>
              <h3>Job Placement</h3>
              <p>Career support and direct employer connections</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">🎓</div>
              <h3>Certificate</h3>
              <p>Industry-recognized completion certificate</p>
            </div>
          </div>
        </section>

        <section className="programs-list">
          <h2>Available Programs</h2>
          <div className="programs-grid">
            {programs.map((program) => (
              <div key={program.id} className="program-card">
                <div className="program-icon">{program.icon}</div>
                <h3>{program.title}</h3>
                <div className="program-meta">
                  <span className="badge badge-blue">{program.duration}</span>
                  <span className="badge badge-yellow">{program.level}</span>
                </div>
                <p className="program-description">{program.description}</p>
                <div className="program-skills">
                  <h4>Skills You'll Learn:</h4>
                  <div className="skills-tags">
                    {program.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
                <Link to="/register" className="btn btn-primary btn-block">
                  Enroll Now
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="programs-cta">
          <h2>Not Sure Which Program is Right for You?</h2>
          <p>Talk to our career advisors to find the perfect fit for your goals</p>
          <div className="cta-buttons">
            <Link to="/register" className="btn btn-secondary btn-lg">
              Get Started
            </Link>
            <Link to="/about" className="btn btn-outline btn-lg">
              Learn More About Us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Programs;
