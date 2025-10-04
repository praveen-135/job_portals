import React, { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        phone: user.phone || '',
        bio: user.bio || '',
        // Student fields
        skills: user.skills || '',
        graduation_year: user.graduation_year || '',
        portfolio_url: user.portfolio_url || '',
        linkedin_url: user.linkedin_url || '',
        github_url: user.github_url || '',
        // Company fields
        company_name: user.company_name || '',
        company_website: user.company_website || '',
        company_description: user.company_description || '',
        company_size: user.company_size || '',
        company_location: user.company_location || '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await authAPI.updateProfile(formData);
      await updateUser();
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Update your personal information</p>
        </div>

        {message.text && (
          <div className={`${message.type}-message`}>{message.text}</div>
        )}

        <form onSubmit={handleSubmit} className="profile-form">
          {/* Basic Information */}
          <div className="form-section">
            <h2>Basic Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                name="bio"
                rows="4"
                placeholder="Tell us about yourself..."
                value={formData.bio}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Student-specific fields */}
          {user?.user_type === 'student' && (
            <div className="form-section">
              <h2>Student Information</h2>
              <div className="form-group">
                <label>Skills (comma-separated)</label>
                <input
                  type="text"
                  name="skills"
                  placeholder="Python, JavaScript, React..."
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Graduation Year</label>
                <input
                  type="number"
                  name="graduation_year"
                  min="2000"
                  max="2030"
                  value={formData.graduation_year}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Portfolio URL</label>
                <input
                  type="url"
                  name="portfolio_url"
                  placeholder="https://..."
                  value={formData.portfolio_url}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>LinkedIn URL</label>
                  <input
                    type="url"
                    name="linkedin_url"
                    placeholder="https://linkedin.com/in/..."
                    value={formData.linkedin_url}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>GitHub URL</label>
                  <input
                    type="url"
                    name="github_url"
                    placeholder="https://github.com/..."
                    value={formData.github_url}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Company-specific fields */}
          {user?.user_type === 'company' && (
            <div className="form-section">
              <h2>Company Information</h2>
              <div className="form-group">
                <label>Company Name *</label>
                <input
                  type="text"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Company Website</label>
                <input
                  type="url"
                  name="company_website"
                  placeholder="https://..."
                  value={formData.company_website}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Company Description</label>
                <textarea
                  name="company_description"
                  rows="4"
                  placeholder="Describe your company..."
                  value={formData.company_description}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Company Size</label>
                  <select name="company_size" value={formData.company_size} onChange={handleChange}>
                    <option value="">Select size</option>
                    <option value="1-10">1-10 employees</option>
                    <option value="11-50">11-50 employees</option>
                    <option value="51-200">51-200 employees</option>
                    <option value="201-500">201-500 employees</option>
                    <option value="500+">500+ employees</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Company Location</label>
                  <input
                    type="text"
                    name="company_location"
                    placeholder="City, Country"
                    value={formData.company_location}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
