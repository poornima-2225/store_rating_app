import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import dashboardService from '../services/dashboardService';

const Dashboard = () => {
  const { currentUser, hasRole } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        let data;
        if (hasRole('admin')) {
          data = await dashboardService.getAdminStats();
        } else if (hasRole('store_owner')) {
          data = await dashboardService.getStoreOwnerStats();
        }
        setStats(data);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [hasRole]);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <h1>Welcome, {currentUser.name}</h1>
      
      {hasRole('admin') && stats && (
        <>
          <h2>Admin Dashboard</h2>
          <div className="dashboard-stats">
            <div className="stat-card">
              <h3>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
            <div className="stat-card">
              <h3>{stats.totalStores}</h3>
              <p>Total Stores</p>
            </div>
            <div className="stat-card">
              <h3>{stats.totalRatings}</h3>
              <p>Total Ratings</p>
            </div>
          </div>
        </>
      )}
      
      {hasRole('store_owner') && stats && (
        <>
          <h2>Store Owner Dashboard</h2>
          <div className="dashboard-stats">
            <div className="stat-card">
              <h3>{stats.averageRating?.toFixed(1) || '0.0'}</h3>
              <p>Average Rating</p>
            </div>
            <div className="stat-card">
              <h3>{stats.totalRatings}</h3>
              <p>Total Ratings</p>
            </div>
          </div>
          
          {stats.recentRatings && stats.recentRatings.length > 0 && (
            <div className="recent-ratings">
              <h3>Recent Ratings</h3>
              <ul>
                {stats.recentRatings.map(rating => (
                  <li key={rating.id}>
                    User rated {rating.rating} stars on {new Date(rating.created_at).toLocaleDateString()}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
      
      {hasRole('user') && (
        <div className="user-welcome">
          <h2>Welcome to Store Rating App</h2>
          <p>Browse stores and submit your ratings to help others discover the best stores.</p>
          <div className="action-cards">
            <div className="action-card">
              <h3>Browse Stores</h3>
              <p>View all stores and see ratings from other users</p>
              <a href="/stores" className="btn btn-primary">View Stores</a>
            </div>
            <div className="action-card">
              <h3>Your Profile</h3>
              <p>Update your password and personal information</p>
              <a href="/profile" className="btn btn-secondary">Edit Profile</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;