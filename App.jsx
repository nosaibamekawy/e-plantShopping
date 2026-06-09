import React, { useState } from 'react';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import AboutUs from './components/AboutUs';

function LandingPage({ onNavigate }) {
  return (
    <div className="landing-page">
      <div className="landing-overlay" />

      {/* Navbar on landing */}
      <nav className="navbar">
        <span className="navbar-brand">Paradise Nursery</span>
        <ul className="navbar-links">
          <li><button onClick={() => onNavigate('home')}>Home</button></li>
          <li><button onClick={() => onNavigate('products')}>Plants</button></li>
          <li><button onClick={() => onNavigate('about')}>About</button></li>
          <li><button onClick={() => onNavigate('cart')}>🛒 Cart</button></li>
        </ul>
      </nav>

      <div className="landing-content">
        <p className="landing-eyebrow">Welcome to</p>
        <h1 className="landing-title">
          Paradise<br />
          <em>Nursery</em>
        </h1>
        <p className="landing-tagline">
          Bringing nature indoors — one plant at a time.
          <br />
          Sustainably sourced. Expertly curated. Lovingly grown.
        </p>
        <button className="btn-primary" onClick={() => onNavigate('products')}>
          <span>Get Started</span>
        </button>
      </div>
    </div>
  );
}

function App() {
  const [page, setPage] = useState('home');

  const navigate = (destination) => {
    setPage(destination);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {page === 'home' && <LandingPage onNavigate={navigate} />}
      {page === 'products' && <ProductList onNavigate={navigate} />}
      {page === 'cart' && <CartItem onNavigate={navigate} />}
      {page === 'about' && <AboutUs onNavigate={navigate} />}
    </>
  );
}

export default App;
