import api from './api';

const dashboardService = {
  async getAdminStats() {
    const response = await api.get('/dashboard/admin');
    return response.data;
  },
  
  async getStoreOwnerStats() {
    const response = await api.get('/dashboard/store-owner');
    return response.data;
  }
};

export default dashboardService;