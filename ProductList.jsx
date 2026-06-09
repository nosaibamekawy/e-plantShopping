import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems, selectCartTotalItems } from '../store/CartSlice';

const plantCategories = [
  {
    name: 'Air-Purifying Plants',
    emoji: '🍃',
    subtitle: 'Breathe easier — these beauties clean your indoor air naturally.',
    plants: [
      {
        name: 'Peace Lily',
        cost: 18.99,
        description: 'An elegant flowering plant that thrives in low light and removes common toxins.',
        emoji: '🌸',
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&q=80',
      },
      {
        name: 'Spider Plant',
        cost: 12.99,
        description: 'Hardy and adaptable, produces trailing "spiderettes" — great for beginners.',
        emoji: '🕷️',
        image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&q=80',
      },
      {
        name: 'Snake Plant',
        cost: 22.99,
        description: 'Virtually indestructible, converts CO₂ to oxygen at night. Perfect bedside plant.',
        emoji: '🐍',
        image: 'https://images.unsplash.com/photo-1616500010046-ecfbe65e0c7a?w=400&q=80',
      },
      {
        name: 'Boston Fern',
        cost: 16.99,
        description: 'Lush, feathery fronds that add humidity and remove formaldehyde.',
        emoji: '🌿',
        image: 'https://images.unsplash.com/photo-1585090280506-5f5a3e3d0f56?w=400&q=80',
      },
      {
        name: 'Rubber Tree',
        cost: 29.99,
        description: 'Bold, glossy leaves and a commanding presence. Purifies air with style.',
        emoji: '🌳',
        image: 'https://images.unsplash.com/photo-1627657404747-d7ad42a66e0d?w=400&q=80',
      },
      {
        name: 'Dracaena',
        cost: 24.99,
        description: 'Striking architectural leaves in green or burgundy. Ideal for offices.',
        emoji: '🌴',
        image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=400&q=80',
      },
    ],
  },
  {
    name: 'Succulents & Cacti',
    emoji: '🌵',
    subtitle: 'Low-maintenance, sun-loving beauties that thrive on a little neglect.',
    plants: [
      {
        name: 'Echeveria',
        cost: 8.99,
        description: 'A rose-shaped succulent with powdery blue-green leaves. Stunning on any shelf.',
        emoji: '🌷',
        image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80',
      },
      {
        name: 'Golden Barrel Cactus',
        cost: 14.99,
        description: 'A classic globe-shaped cactus with golden spines. Desert chic at its finest.',
        emoji: '🌵',
        image: 'https://images.unsplash.com/photo-1535567465679-8a6946da8214?w=400&q=80',
      },
      {
        name: 'Aloe Vera',
        cost: 11.99,
        description: 'The ultimate plant multitasker — gorgeous decor and natural skin soother.',
        emoji: '🌿',
        image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&q=80',
      },
      {
        name: 'Haworthia',
        cost: 9.99,
        description: 'Tiny, translucent-tipped rosette that loves indirect light. Perfect for desks.',
        emoji: '🔮',
        image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80',
      },
      {
        name: 'Jade Plant',
        cost: 15.99,
        description: 'A long-lived succulent tree said to bring good luck. Grows for decades.',
        emoji: '🪴',
        image: 'https://images.unsplash.com/photo-1604031047001-b73ef8e46c9d?w=400&q=80',
      },
      {
        name: 'String of Pearls',
        cost: 17.99,
        description: 'Cascading strings of perfect pearl-like beads. A showstopper in hanging baskets.',
        emoji: '📿',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
      },
    ],
  },
  {
    name: 'Tropical Foliage',
    emoji: '🌺',
    subtitle: 'Lush, bold, statement-making plants that bring the jungle indoors.',
    plants: [
      {
        name: 'Monstera Deliciosa',
        cost: 34.99,
        description: 'The iconic split-leaf philodendron. Bold, sculptural, and effortlessly cool.',
        emoji: '🌿',
        image: 'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=400&q=80',
      },
      {
        name: 'Bird of Paradise',
        cost: 49.99,
        description: 'Dramatic paddle-shaped leaves that command any room. A true statement piece.',
        emoji: '🦜',
        image: 'https://images.unsplash.com/photo-1593691509639-f9d5a4d3c6d0?w=400&q=80',
      },
      {
        name: 'Pothos (Golden)',
        cost: 10.99,
        description: 'The most forgiving trailing plant known to humanity. Thrives on neglect.',
        emoji: '💛',
        image: 'https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?w=400&q=80',
      },
      {
        name: 'Calathea Orbifolia',
        cost: 27.99,
        description: 'Stunning silver-green striped leaves that move with the light. Living art.',
        emoji: '🎨',
        image: 'https://images.unsplash.com/photo-1611211232932-da3113c5b960?w=400&q=80',
      },
      {
        name: 'Fiddle Leaf Fig',
        cost: 44.99,
        description: 'A design world favourite with large, violin-shaped glossy leaves.',
        emoji: '🎻',
        image: 'https://images.unsplash.com/photo-1545165375-2f4df3b34d9a?w=400&q=80',
      },
      {
        name: 'ZZ Plant',
        cost: 26.99,
        description: 'Waxy, deep green leaves on graceful arching stems. Thrives in any light.',
        emoji: '✨',
        image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400&q=80',
      },
    ],
  },
];

function PlantCard({ plant, onAddToCart, isInCart }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="plant-card">
      <div className="plant-thumb">
        {!imgError ? (
          <img
            src={plant.image}
            alt={plant.name}
            onError={() => setImgError(true)}
          />
        ) : (
          <span>{plant.emoji}</span>
        )}
      </div>
      <div className="plant-info">
        <h3 className="plant-name">{plant.name}</h3>
        <p className="plant-description">{plant.description}</p>
        <div className="plant-footer">
          <span className="plant-price">${plant.cost.toFixed(2)}</span>
          <button
            className="btn-add-cart"
            onClick={() => onAddToCart(plant)}
            disabled={isInCart}
          >
            {isInCart ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalItems = useSelector(selectCartTotalItems);

  const isInCart = (plantName) => cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="products-page">
      {/* Navbar */}
      <nav className="navbar">
        <span className="navbar-brand" onClick={() => onNavigate('home')}>
          Paradise Nursery
        </span>
        <ul className="navbar-links">
          <li><button onClick={() => onNavigate('home')}>Home</button></li>
          <li><button onClick={() => onNavigate('products')}>Plants</button></li>
          <li><button onClick={() => onNavigate('about')}>About</button></li>
          <li>
            <button className="cart-icon-btn" onClick={() => onNavigate('cart')}>
              🛒 Cart
              {totalItems > 0 && (
                <span className="cart-badge" key={totalItems}>{totalItems}</span>
              )}
            </button>
          </li>
        </ul>
      </nav>

      {/* Header */}
      <div className="products-header">
        <h1>Our Plant Collection</h1>
        <p>Thoughtfully curated from sustainable nurseries worldwide</p>
      </div>

      {/* Plant Categories */}
      <div className="products-container">
        {plantCategories.map((category) => (
          <div key={category.name} className="category-section">
            <h2 className="category-title">
              <span>{category.emoji}</span> {category.name}
            </h2>
            <p className="category-subtitle">{category.subtitle}</p>
            <div className="category-divider" />
            <div className="plants-grid">
              {category.plants.map((plant) => (
                <PlantCard
                  key={plant.name}
                  plant={plant}
                  onAddToCart={handleAddToCart}
                  isInCart={isInCart(plant.name)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
