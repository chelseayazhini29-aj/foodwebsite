import React from 'react';

function Cart({ items }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: '20px', backgroundColor: '#fefefe' }}>
      <h2>🛒 Your Cart</h2>
      {items.length === 0 ? <p>No items yet.</p> : (
        <ul>
          {items.map((item, i) => (
            <li key={i}>{item.name} - ₹{item.price}</li>
          ))}
        </ul>
      )}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;