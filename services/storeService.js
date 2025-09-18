import api from './api';

const storeService = {
  async getAllStores(filters = {}) {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });
    
    const response = await api.get(`/stores?${params}`);
    return response.data;
  },
  
  async createStore(storeData) {
    const response = await api.post('/stores', storeData);
    return response.data;
  },
  
  async getStoreById(storeId) {
    const response = await api.get(`/stores/${storeId}`);
    return response.data;
  }
};

export default storeService;