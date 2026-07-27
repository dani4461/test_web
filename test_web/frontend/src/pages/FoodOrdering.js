import React, { useState, useEffect, useCallback } from 'react';
import '../styles/pages.css';
import { getFoodItems } from '../services/foodService';
import {
  getCart,
  addToCart as apiAddToCart,
  updateCartItem as apiUpdateCartItem,
  removeCartItem as apiRemoveCartItem
} from '../services/cartService';
import { checkout } from '../services/orderService';

// These match the categories seeded in backend/database/seed.sql for food_items.
const categories = ['all', 'main', 'salad', 'pizza', 'pasta', 'appetizer'];
const categoryLabels = {
  all: 'All Items',
  main: 'Main Course',
  salad: 'Salads',
  pizza: 'Pizza',
  pasta: 'Pasta',
  appetizer: 'Appetizers'
};

function FoodOrdering() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [cart, setCart] = useState([]); // [{ cartItemId, itemType, itemId, name, price, quantity, subtotal }]
  const [cartError, setCartError] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);

  const fetchFood = useCallback(() => {
    setLoading(true);
    setError('');
    getFoodItems(selectedCategory)
      .then(data => setFoodItems(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  useEffect(() => {
    fetchFood();
  }, [fetchFood]);

  // Load the user's persisted cart (only the food items belong on this page).
  useEffect(() => {
    getCart()
      .then(data => setCart((data.items || []).filter(i => i.itemType === 'food')))
      .catch(err => setCartError(err.message));
  }, []);

  const handleAddToCart = async (item) => {
    setCartError('');
    try {
      const data = await apiAddToCart({ itemType: 'food', itemId: item.id, quantity: 1 });
      setCart(data.cart.items.filter(i => i.itemType === 'food'));
    } catch (err) {
      setCartError(err.message);
    }
  };

  const handleRemoveFromCart = async (cartItemId) => {
    setCartError('');
    try {
      const data = await apiRemoveCartItem(cartItemId);
      setCart(data.cart.items.filter(i => i.itemType === 'food'));
    } catch (err) {
      setCartError(err.message);
    }
  };

  const handleUpdateQuantity = async (cartItemId, quantity) => {
    setCartError('');
    try {
      if (quantity <= 0) {
        const data = await apiRemoveCartItem(cartItemId);
        setCart(data.cart.items.filter(i => i.itemType === 'food'));
      } else {
        const data = await apiUpdateCartItem(cartItemId, quantity);
        setCart(data.cart.items.filter(i => i.itemType === 'food'));
      }
    } catch (err) {
      setCartError(err.message);
    }
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleOrderSubmit = async () => {
    if (cart.length === 0) {
      alert('Please add items to your cart');
      return;
    }
    try {
      const order = await checkout();
      alert(`Order placed successfully! Total: $${Number(order.total).toFixed(2)}\nEstimated delivery time: 30-45 mins`);
      setCart([]);
      setShowOrderModal(false);
      setShowCart(false);
    } catch (err) {
      alert(`Could not place order: ${err.message}`);
    }
  };

  return (
    <div className="booking-page">
      <div className="page-header">
        <h1>Food Ordering</h1>
        <p>Delicious meals delivered to your room</p>
      </div>

      {/* Cart Icon */}
      <div className="cart-icon-container">
        <button
          onClick={() => setShowCart(!showCart)}
          className="cart-icon-btn"
        >
          <i className="fas fa-shopping-cart"></i>
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </button>
      </div>

      {cartError && <div className="error-message">{cartError}</div>}

      {/* Categories */}
      <section className="categories-section">
        <h2>Categories</h2>
        <div className="categories">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>
      </section>

      {error && <div className="error-message">{error}</div>}

      <div className="food-ordering-container">
        {/* Food Items */}
        <div className={`food-items-section ${showCart ? 'with-cart' : ''}`}>
          <h2>{categoryLabels[selectedCategory]}</h2>
          {loading ? (
            <p>Loading food items...</p>
          ) : (
            <div className="food-grid">
              {foodItems.map(item => (
                <div key={item.id} className="food-card">
                  <div className="food-image">
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="food-content">
                    <h3>{item.name}</h3>
                    <p className="description">{item.description}</p>
                    <p className="prep-time">
                      <i className="fas fa-clock"></i> {item.preparation_time}
                    </p>
                    <div className="food-footer">
                      <span className="price">${Number(item.price).toFixed(2)}</span>
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="btn btn-primary btn-small"
                      >
                        <i className="fas fa-plus"></i> Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Sidebar */}
        {showCart && (
          <div className="cart-sidebar">
            <h2>Your Cart ({totalItems})</h2>

            {cart.length > 0 ? (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.cartItemId} className="cart-item">
                      <div className="item-info">
                        <h4>{item.name}</h4>
                        <p>${Number(item.price).toFixed(2)}</p>
                      </div>
                      <div className="quantity-control">
                        <button onClick={() => handleUpdateQuantity(item.cartItemId, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => handleUpdateQuantity(item.cartItemId, item.quantity + 1)}>+</button>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item.cartItemId)}
                        className="remove-btn"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Delivery Fee:</span>
                    <span>$0.00</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowOrderModal(true)}
                  className="btn btn-primary btn-full"
                >
                  Place Order
                </button>
              </>
            ) : (
              <p className="empty-cart">Your cart is empty</p>
            )}
          </div>
        )}
      </div>

      {/* Order Modal */}
      {showOrderModal && (
        <div className="modal-overlay" onClick={() => setShowOrderModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowOrderModal(false)}>
              <i className="fas fa-times"></i>
            </button>
            <h2>Confirm Your Order</h2>
            <div className="order-summary">
              <h3>Order Items:</h3>
              {cart.map(item => (
                <p key={item.cartItemId}>
                  {item.name} x {item.quantity} = ${item.subtotal.toFixed(2)}
                </p>
              ))}
              <hr />
              <p className="total"><strong>Total: ${totalPrice.toFixed(2)}</strong></p>
            </div>
            <div className="modal-buttons">
              <button onClick={handleOrderSubmit} className="btn btn-primary">
                Confirm & Place Order
              </button>
              <button onClick={() => setShowOrderModal(false)} className="btn btn-secondary">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FoodOrdering;
