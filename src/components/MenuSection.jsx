import React from 'react';
import FoodCard from './FoodCard';
import { foodItems } from '../data/foodIteams';

function MenuSection({ addToCart }) {
  return (
    <div>
      <h2>Menu</h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
        {foodItems.map((item, index) => (
          <FoodCard key={index} {...item} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default MenuSection;