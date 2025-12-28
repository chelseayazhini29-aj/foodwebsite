import React, {useState} from 'react';
import FoodCard from '../components/FoodCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import { foodItems } from '../data/foodIteams';
function Menu({ addToCart }) {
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
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {filteredItems.map((item, index) => (
          <FoodCard key={index} {...item} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Menu;