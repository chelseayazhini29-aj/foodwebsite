import React, {useState} from 'react';
import FoodCard from '../components/FoodCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import { foodItems } from '../data/foodIteams';

function MenuInfo({ addToCart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...new Set(foodItems.map(item => item.category))];

  const filteredItems = foodItems.filter(item =>
    (category === 'All' || item.category === category) &&
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <SearchBar onSearch={setSearchTerm} />
      <CategoryFilter categories={categories} onSelect={setCategory} />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <FoodCard key={index} {...item} onAdd={addToCart} />
          ))
        ) : (
          <p>No matching items found.</p>
        )}
      </div>
    </div>
  );
}

export default MenuInfo;