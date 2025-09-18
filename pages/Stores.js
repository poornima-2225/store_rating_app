import React, { useState, useEffect } from 'react';
import storeService from '../services/storeService';
import ratingService from '../services/ratingService';
import StoreCard from '../components/StoreCard';
import StoreTable from '../components/StoreTable';
import { useAuth } from '../contexts/AuthContext';

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [userRatings, setUserRatings] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  const { hasRole } = useAuth();

  useEffect(() => {
    loadStores();
    loadUserRatings();
  }, []);

  const loadStores = async () => {
    try {
      const storesData = await storeService.getAllStores();
      setStores(storesData);
      setLoading(false);
    } catch (error) {
      console.error('Error loading stores:', error);
      setLoading(false);
    }
  };

  const loadUserRatings = async () => {
    try {
      const ratings = await ratingService.getUserRatings();
      const ratingsMap = {};
      ratings.forEach(rating => {
        ratingsMap[rating.store_id] = rating.rating;
      });
      setUserRatings(ratingsMap);
    } catch (error) {
      console.error('Error loading user ratings:', error);
    }
  };

  const handleRatingUpdate = (storeId, rating) => {
    setUserRatings(prev => ({ ...prev, [storeId]: rating }));
    
    // Update the store's average rating locally
    setStores(prev => prev.map(store => {
      if (store.id === storeId) {
        // This is a simplified calculation - in a real app, you'd want to get updated data from the server
        const totalRatings = store.total_ratings || 0;
        const currentTotal = store.average_rating ? store.average_rating * totalRatings : 0;
        const newTotal = currentTotal - (userRatings[storeId] || 0) + rating;
        const newTotalRatings = userRatings[storeId] ? totalRatings : totalRatings + 1;
        
        return {
          ...store,
          average_rating: newTotal / newTotalRatings,
          total_ratings: newTotalRatings
        };
      }
      return store;
    }));
  };

  const filteredStores = stores.filter(store => 
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="loading">Loading stores...</div>;

  return (
    <div className="stores-page">
      <div className="page-header">
        <h1>Stores</h1>
        <div className="view-controls">
          <button 
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Grid View
          </button>
          <button 
            className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            Table View
          </button>
        </div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or address"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {hasRole('admin') && (
        <div className="admin-actions">
          <button className="btn btn-primary">Add New Store</button>
        </div>
      )}

      {filteredStores.length === 0 ? (
        <div className="no-results">
          <p>No stores found matching your search.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="stores-grid">
          {filteredStores.map(store => (
            <StoreCard
              key={store.id}
              store={store}
              userRating={userRatings[store.id]}
              onRatingUpdate={handleRatingUpdate}
            />
          ))}
        </div>
      ) : (
        <StoreTable 
          stores={filteredStores}
          onStoreClick={(store) => console.log('Store clicked:', store)}
        />
      )}
    </div>
  );
};

export default Stores;