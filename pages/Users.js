import React, { useState, useEffect, useCallback } from 'react';
import userService from '../services/userService';
import UserTable from '../components/UserTable';
import UserForm from '../components/UserForm';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [filters, setFilters] = useState({
    name: '',
    email: '',
    address: '',
    role: ''
  });

  // ✅ Wrap loadUsers in useCallback to prevent ESLint warning
  const loadUsers = useCallback(async () => {
    try {
      const usersData = await userService.getAllUsers(filters);
      setUsers(usersData);
      setLoading(false);
    } catch (error) {
      console.error('Error loading users:', error);
      setLoading(false);
    }
  }, [filters]); // only re-create when filters change

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setShowForm(true);
  };

  const handleCreateUser = () => {
    setSelectedUser(null);
    setShowForm(true);
  };

  const handleFormSubmit = async (userData) => {
    try {
      if (selectedUser) {
        // Update existing user
        await userService.updateUser(selectedUser.id, userData);
      } else {
        // Create new user
        await userService.createUser(userData);
      }
      setShowForm(false);
      loadUsers(); // Reload users
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setSelectedUser(null);
  };

  if (loading) return <div className="loading">Loading users...</div>;

  return (
    <div className="users-page">
      <div className="page-header">
        <h1>User Management</h1>
        <button className="btn btn-primary" onClick={handleCreateUser}>
          Add New User
        </button>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label>Name:</label>
          <input
            type="text"
            value={filters.name}
            onChange={(e) => handleFilterChange('name', e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Email:</label>
          <input
            type="text"
            value={filters.email}
            onChange={(e) => handleFilterChange('email', e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Address:</label>
          <input
            type="text"
            value={filters.address}
            onChange={(e) => handleFilterChange('address', e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Role:</label>
          <select
            value={filters.role}
            onChange={(e) => handleFilterChange('role', e.target.value)}
          >
            <option value="">All Roles</option>
            <option value="user">User</option>
            <option value="store_owner">Store Owner</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      {showForm ? (
        <UserForm
          user={selectedUser}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      ) : (
        <UserTable users={users} onUserClick={handleUserClick} />
      )}
    </div>
  );
};

export default Users;
