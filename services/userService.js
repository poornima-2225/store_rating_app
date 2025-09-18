import api from './api';

const userService = {
  async getAllUsers(filters = {}) {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });
    
    const response = await api.get(`/users?${params}`);
    return response.data;
  },
  
  async createUser(userData) {
    const response = await api.post('/users', userData);
    return response.data;
  },
  
  async getUserById(userId) {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  }
};

export default userService;