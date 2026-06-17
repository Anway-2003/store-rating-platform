import React from 'react';

const StoreCard = ({ store, myRating, onRate }) => {
  // Calculate average rating dynamically inside the card
  const totalRatings = store.ratings?.length || 0;
  const avgRating = totalRatings > 0 
    ? (store.ratings.reduce((acc, curr) => acc + curr.rating, 0) / totalRatings).toFixed(1)
    : 'No ratings yet';

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#fff', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <h3 style={{ margin: 0, color: '#2c3e50' }}>{store.name}</h3>
      <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.95rem' }}>📍 {store.address}</p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
        <div>
          <span style={{ display: 'block', fontSize: '0.85rem', color: '#6c757d', marginBottom: '4px' }}>Overall Rating</span>
          <strong style={{ fontSize: '1.2rem', color: '#f39c12' }}>⭐ {avgRating} {totalRatings > 0 ? '/ 5' : ''}</strong>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <span style={{ display: 'block', fontSize: '0.85rem', color: '#6c757d', marginBottom: '4px' }}>
            Your Rating: {myRating ? `${myRating} / 5` : 'None'}
          </span>
          <select 
            value={myRating || ""} 
            onChange={(e) => onRate(store.id, e.target.value)}
            style={{ padding: '6px 10px', borderRadius: '4px', border: '1px solid #ced4da', cursor: 'pointer' }}
          >
            <option value="" disabled>Submit Rating</option>
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>{num} Stars</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default StoreCard;