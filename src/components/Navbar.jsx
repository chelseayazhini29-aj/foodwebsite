import React from 'react';
import logo from '../assets/logo.png';


import { Link } from 'react-router-dom';

function Navbar({ cartCount }) {
  return (
    <nav
      style={{
        backgroundColor: '#ff6f61',
        padding: '10px 20px',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <img src={logo} alt="Foodie Logo" style={{ height: '40px' }} />
     
     <div>
        <Link to="/Home" style={{ marginRight: '15px', color: 'white', textDecoration: 'none' }}>
          Home
        </Link>
        <Link to="/menu" style={{ marginRight: '15px', color: 'white', textDecoration: 'none' }}>
          Menu
        </Link>
        <Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>
          Contact
        </Link>
      </div>

      <div>🛒 Cart ({cartCount})</div>
    </nav>
  );
}

export default Navbar;