import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import authService from '../services/authService';

const Profile = () => {
  const { currentUser } = useAuth();
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return setError('New passwords do not match');
    }
    
    try {
      setError('');
      setMessage('');
      setLoading(true);
      
      await authService.updatePassword(
        passwordData.currentPassword,
        passwordData.newPassword
      );
      
      setMessage('Password updated successfully');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (err) {
      setError('Failed to update password: ' + (err.response?.data?.error || err.message));
    }
    setLoading(false);
  };

  return (
    <div className="profile-page">
      <h1>Your Profile</h1>
      
      <div className="profile-info">
        <h2>Personal Information</h2>
        <div className="info-item">
          <label>Name:</label>
          <span>{currentUser.name}</span>
        </div>
        <div className="info-item">
          <label>Email:</label>
          <span>{currentUser.email}</span>
        </div>
        <div className="info-item">
          <label>Address:</label>
          <span>{currentUser.address}</span>
        </div>
        <div className="info-item">
          <label>Role:</label>
          <span className={`role-badge role-${currentUser.role}`}>
            {currentUser.role}
          </span>
        </div>
      </div>
      
      <div className="password-section">
        <h2>Change Password</h2>
        
        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="currentPassword">Current Password</label>
            <input
              type="password"
              id="currentPassword"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handleChange}
              required
              minLength={8}
              maxLength={16}
            />
            <small>8-16 characters with uppercase and special character</small>
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm New Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={passwordData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
          
          <button disabled={loading} type="submit" className="btn btn-primary">
            {loading ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;