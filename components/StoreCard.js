import React from 'react';
import ratingService from '../services/ratingService';

const StoreCard = ({ store, userRating, onRatingUpdate }) => {
  const handleRateStore = async (rating) => {
    try {
      await ratingService.rateStore(store.id, rating);
      onRatingUpdate(store.id, rating);
    } catch (error) {
      console.error('Error rating store:', error);
    }
  };

  return (
    <div className="store-card">
      <h3>{store.name}</h3>
      <p className="store-address">{store.address}</p>
      <p className="store-email">{store.email}</p>
      
      <div className="rating-section">
        <div className="average-rating">
  Average Rating:{" "}
  {store.average_rating !== null && store.average_rating !== undefined
    ? Number(store.average_rating).toFixed(1)
    : "No ratings yet"}
</div>

        

        
        <div className="user-rating">
          <span>Your Rating: </span>
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              className={`star ${star <= (userRating || 0) ? 'active' : ''}`}
              onClick={() => handleRateStore(star)}
              aria-label={`Rate ${star} stars`}
            >
              ★
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoreCard;