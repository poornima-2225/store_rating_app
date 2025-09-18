import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authService.setToken(token);
      authService.getCurrentUser()
        .then(user => {
          setCurrentUser(user);
          setLoading(false);
        })
        .catch(() => {
          localStorage.removeItem('token');
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    if (response.token) {
      localStorage.setItem('token', response.token);
      setCurrentUser(response.user);
    }
    return response;
  };

  const register = async (userData) => {
    const response = await authService.register(userData);
    if (response.token) {
      localStorage.setItem('token', response.token);
      setCurrentUser(response.user);
    }
    return response;
  };

  const logout = () => {
    localStorage.removeItem('token');
    authService.removeToken();
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    hasRole: (role) => currentUser?.role === role
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};