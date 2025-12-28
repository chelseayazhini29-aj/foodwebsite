import React from 'react';

function CategoryFilter({ categories, onSelect }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      {categories.map((cat) => (
        <button key={cat} onClick={() => onSelect(cat)} style={{ marginRight: '10px' }}>
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;