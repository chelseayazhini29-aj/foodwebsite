import React from 'react';
import styles from '../styles/FoodCard.module.css';

function FoodCard({ name, image, price, category, onAdd }) {
  return (
    <div className={styles.card}>
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{category}</p>
      <p>₹{price}</p>
      <button onClick={() => onAdd({ name, price })}>Add to Cart</button>
    </div>
  );
}

export default FoodCard;