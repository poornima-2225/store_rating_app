import api from './api';

const ratingService = {
  async rateStore(storeId, rating) {
    const response = await api.post('/ratings', { storeId, rating });
    return response.data;
  },
  
  async updateRating(ratingId, rating) {
    const response = await api.put(`/ratings/${ratingId}`, { rating });
    return response.data;
  },
  
  async getUserRatings() {
    const response = await api.get('/ratings/user');
    return response.data;
  },
  
  async getStoreRatings(storeId) {
    const response = await api.get(`/ratings/store/${storeId}`);
    return response.data;
  }
};

export default ratingService;