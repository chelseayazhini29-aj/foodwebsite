import React,{useState} from 'react';
import { BrowserRouter as Router,Routes,Route,useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Home from './pages/Home';
import MenuInfo from './pages/MenuInfo';
import Contact from './pages/Contact';
import SearchBar from './components/SearchBar';

function AppWrapper() {
  const [cartItems, setCartItems] = useState([]);
  const location = useLocation();

  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

  const showCart = location.pathname === '/menu';

  return (
    <>
      <Navbar cartCount={cartItems.length} />
      <div style={{ display: 'flex', minHeight: '80vh' }}>
        <div style={{ flex: 3, padding: '20px' }}>
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/menu" element={<MenuInfo addToCart={addToCart} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/menu" element={<MenuInfo addToCart={addToCart} />} />
          </Routes>
        </div>

        {showCart && (
          <div style={{ flex: 1, padding: '20px', backgroundColor: '#f9f9f9', borderLeft: '1px solid #ccc' }}>
            <Cart items={cartItems} />
          </div>
        )}
      </div>
      <Footer />
      <SearchBar/>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;