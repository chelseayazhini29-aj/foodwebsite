import React from 'react';
import food from '../assets/food.png';


function Home() {
   
  return (
    <>
      <h1 style={{ textAlign: 'center' }}>Welcome to Foodie! Explore our delicious dishes.</h1>
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <img src={food} alt="Restaurant Logo" />
      </div>
    </>
  );
}

export default Home;