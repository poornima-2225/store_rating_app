import api from './api';

const authService = {
  setToken(token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  },
  
  removeToken() {
    delete api.defaults.headers.common['Authorization'];
  },
  
  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  
  async register(userData) {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },
  
  async getCurrentUser() {
    const response = await api.get('/auth/me');
    return response.data.user;
  },
  
  async updatePassword(currentPassword, newPassword) {
    const response = await api.put('/users/password', {
      currentPassword,
      newPassword
    });
    return response.data;
  }
};

export default authService;