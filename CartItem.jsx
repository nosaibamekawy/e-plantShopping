import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  updateQuantity,
  selectCartItems,
  selectCartTotalItems,
  selectCartTotalCost,
} from '../store/CartSlice';

function CartItemRow({ item }) {
  const dispatch = useDispatch();
  const [imgError, setImgError] = useState(false);

  const handleIncrease = () => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrease = () => {
    if (item.quantity === 1) {
      dispatch(removeItem(item.name));
    } else {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    }
  };

  const handleDelete = () => {
    dispatch(removeItem(item.name));
  };

  const itemTotal = (item.cost * item.quantity).toFixed(2);

  return (
    <div className="cart-item">
      {/* Thumbnail */}
      <div className="cart-item-thumb">
        {item.image && !imgError ? (
          <img
            src={item.image}
            alt={item.name}
            onError={() => setImgError(true)}
          />
        ) : (
          <span>{item.emoji || '🌿'}</span>
        )}
      </div>

      {/* Details */}
      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p className="cart-item-unit-price">Unit price: ${item.cost.toFixed(2)}</p>
        <div className="cart-item-controls">
          <button className="qty-btn" onClick={handleDecrease} aria-label="Decrease quantity">
            −
          </button>
          <span className="qty-display">{item.quantity}</span>
          <button className="qty-btn" onClick={handleIncrease} aria-label="Increase quantity">
            +
          </button>
        </div>
      </div>

      {/* Right side: total + delete */}
      <div className="cart-item-right">
        <span className="cart-item-total">${itemTotal}</span>
        <button className="btn-delete" onClick={handleDelete} aria-label="Remove item">
          Remove
        </button>
      </div>
    </div>
  );
}

function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalItems = useSelector(selectCartTotalItems);
  const totalCost = useSelector(selectCartTotalCost);
  const [showModal, setShowModal] = useState(false);

  const handleCheckout = () => {
    setShowModal(true);
  };

  return (
    <div className="cart-page">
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
      <div className="cart-header">
        <h1>Your Cart</h1>
      </div>

      <div className="cart-container">
        {cartItems.length === 0 ? (
          /* Empty state */
          <div className="cart-empty">
            <div className="empty-icon">🪴</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any plants yet. Let's fix that!</p>
            <button className="btn-primary" onClick={() => onNavigate('products')}>
              <span>Browse Plants</span>
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <CartItemRow key={item.name} item={item} />
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <div className="cart-summary-row">
                <span>Items ({totalItems})</span>
                <span>${totalCost.toFixed(2)}</span>
              </div>
              <div className="cart-summary-row">
                <span>Shipping</span>
                <span style={{ color: 'var(--green-light)' }}>Free 🌿</span>
              </div>
              <div className="cart-total-row">
                <span className="cart-total-label">Total</span>
                <span className="cart-total-amount">${totalCost.toFixed(2)}</span>
              </div>
              <div className="cart-actions">
                <button className="btn-continue" onClick={() => onNavigate('products')}>
                  ← Continue Shopping
                </button>
                <button className="btn-checkout" onClick={handleCheckout}>
                  Checkout →
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Checkout Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">🌱</div>
            <h2>Coming Soon!</h2>
            <p>
              Our checkout is currently being planted and will be ready to bloom shortly.
              Thank you for your patience — good things take time to grow!
            </p>
            <button className="btn-primary" onClick={() => setShowModal(false)}>
              <span>Keep Shopping</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartItem;
