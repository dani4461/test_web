import React, { useState, useEffect, useCallback } from 'react';
import '../styles/dashboard.css';

import { getHotels, bookHotel } from '../services/hotelService';
import { getRooms, bookRoom } from '../services/roomService';
import { getFoodItems } from '../services/foodService';
import { getDrinks } from '../services/drinkService';
import {
  getCart,
  addToCart as apiAddToCart,
  updateCartItem as apiUpdateCartItem,
  removeCartItem as apiRemoveCartItem
} from '../services/cartService';
import { checkout } from '../services/orderService';

function Dashboard({ userData }) {
  const [activeTab, setActiveTab] = useState('hotels');

  // Booking modal (shared by hotels + rooms)
  const [bookingType, setBookingType] = useState(null); // 'hotel' | 'room'
  const [bookingData, setBookingData] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');

  // Cart (backed by /api/cart)
  const [cart, setCart] = useState([]); // [{ cartItemId, itemType, itemId, name, price, quantity, subtotal }]
  const [showCart, setShowCart] = useState(false);
  const [cartError, setCartError] = useState('');

  // Data from the API
  const [hotels, setHotels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [coldDrinks, setColdDrinks] = useState([]);

  const [loading, setLoading] = useState({ hotels: false, rooms: false, food: false, drinks: false });
  const [errors, setErrors] = useState({ hotels: '', rooms: '', food: '', drinks: '' });

  const [filters, setFilters] = useState({
    destination: '',
    checkInDate: '',
    checkOutDate: '',
    guests: 1,
    rooms: 1,
    roomType: 'all',
    priceRange: 300,
    foodCategory: 'all',
    drinkCategory: 'all'
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // ---- Fetch cart on load (user is always authenticated on the Dashboard route) ----
  useEffect(() => {
    getCart()
      .then(data => setCart(data.items || []))
      .catch(err => setCartError(err.message));
  }, []);

  // ---- Fetch hotels whenever the destination search changes ----
  const fetchHotels = useCallback(() => {
    setLoading(prev => ({ ...prev, hotels: true }));
    setErrors(prev => ({ ...prev, hotels: '' }));
    getHotels({ destination: filters.destination })
      .then(data => setHotels(data))
      .catch(err => setErrors(prev => ({ ...prev, hotels: err.message })))
      .finally(() => setLoading(prev => ({ ...prev, hotels: false })));
  }, [filters.destination]);

  useEffect(() => {
    if (activeTab === 'hotels') fetchHotels();
  }, [activeTab, fetchHotels]);

  // ---- Fetch rooms whenever the room filters change ----
  const fetchRooms = useCallback(() => {
    setLoading(prev => ({ ...prev, rooms: true }));
    setErrors(prev => ({ ...prev, rooms: '' }));
    getRooms({ type: filters.roomType, maxPrice: filters.priceRange, guests: filters.guests })
      .then(data => setRooms(data))
      .catch(err => setErrors(prev => ({ ...prev, rooms: err.message })))
      .finally(() => setLoading(prev => ({ ...prev, rooms: false })));
  }, [filters.roomType, filters.priceRange, filters.guests]);

  useEffect(() => {
    if (activeTab === 'rooms') fetchRooms();
  }, [activeTab, fetchRooms]);

  // ---- Fetch food whenever the category changes ----
  const fetchFood = useCallback(() => {
    setLoading(prev => ({ ...prev, food: true }));
    setErrors(prev => ({ ...prev, food: '' }));
    getFoodItems(filters.foodCategory)
      .then(data => setFoodItems(data))
      .catch(err => setErrors(prev => ({ ...prev, food: err.message })))
      .finally(() => setLoading(prev => ({ ...prev, food: false })));
  }, [filters.foodCategory]);

  useEffect(() => {
    if (activeTab === 'food') fetchFood();
  }, [activeTab, fetchFood]);

  // ---- Fetch drinks whenever the category changes ----
  const fetchDrinks = useCallback(() => {
    setLoading(prev => ({ ...prev, drinks: true }));
    setErrors(prev => ({ ...prev, drinks: '' }));
    getDrinks(filters.drinkCategory)
      .then(data => setColdDrinks(data))
      .catch(err => setErrors(prev => ({ ...prev, drinks: err.message })))
      .finally(() => setLoading(prev => ({ ...prev, drinks: false })));
  }, [filters.drinkCategory]);

  useEffect(() => {
    if (activeTab === 'drinks') fetchDrinks();
  }, [activeTab, fetchDrinks]);

  // ---- Cart actions (persisted via /api/cart) ----
  const handleAddToCart = async (item, itemType) => {
    setCartError('');
    try {
      const data = await apiAddToCart({ itemType, itemId: item.id, quantity: 1 });
      setCart(data.cart.items);
    } catch (err) {
      setCartError(err.message);
    }
  };

  const handleUpdateQuantity = async (cartItemId, quantity) => {
    setCartError('');
    try {
      if (quantity <= 0) {
        const data = await apiRemoveCartItem(cartItemId);
        setCart(data.cart.items);
      } else {
        const data = await apiUpdateCartItem(cartItemId, quantity);
        setCart(data.cart.items);
      }
    } catch (err) {
      setCartError(err.message);
    }
  };

  const handleRemoveFromCart = async (cartItemId) => {
    setCartError('');
    try {
      const data = await apiRemoveCartItem(cartItemId);
      setCart(data.cart.items);
    } catch (err) {
      setCartError(err.message);
    }
  };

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
      setShowCart(false);
    } catch (err) {
      alert(`Could not place order: ${err.message}`);
    }
  };

  // ---- Hotel / Room booking ----
  const handleBookHotel = (hotel) => {
    setBookingType('hotel');
    setBookingData(hotel);
    setBookingError('');
    setShowBookingModal(true);
  };

  const handleBookRoom = (room) => {
    setBookingType('room');
    setBookingData(room);
    setBookingError('');
    setShowBookingModal(true);
  };

  const handleConfirmBooking = async () => {
    setBookingLoading(true);
    setBookingError('');
    try {
      const payload = {
        checkIn: filters.checkInDate || undefined,
        checkOut: filters.checkOutDate || undefined,
        guests: filters.guests
      };

      let result;
      if (bookingType === 'hotel') {
        result = await bookHotel(bookingData.id, { ...payload, rooms: filters.rooms });
      } else {
        result = await bookRoom(bookingData.id, payload);
      }

      alert(`${bookingType === 'hotel' ? 'Hotel' : 'Room'} booking confirmed for ${bookingData.name}!\nCheck-in: ${filters.checkInDate || 'N/A'}\nCheck-out: ${filters.checkOutDate || 'N/A'}\nTotal: $${Number(result.totalPrice).toFixed(2)}`);
      setShowBookingModal(false);
    } catch (err) {
      setBookingError(err.message);
    } finally {
      setBookingLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchHotels();
  };

  const foodCartItems = cart.filter(item => item.itemType === 'food');
  const drinkCartItems = cart.filter(item => item.itemType === 'drink');

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {userData?.name || 'Guest'}!</h1>
        <p>Your Hotel Management Dashboard</p>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button
          className={`tab-button ${activeTab === 'hotels' ? 'active' : ''}`}
          onClick={() => setActiveTab('hotels')}
        >
          <i className="fas fa-hotel"></i> Hotels
        </button>
        <button
          className={`tab-button ${activeTab === 'rooms' ? 'active' : ''}`}
          onClick={() => setActiveTab('rooms')}
        >
          <i className="fas fa-door-open"></i> Rooms
        </button>
        <button
          className={`tab-button ${activeTab === 'food' ? 'active' : ''}`}
          onClick={() => setActiveTab('food')}
        >
          <i className="fas fa-utensils"></i> Food
        </button>
        <button
          className={`tab-button ${activeTab === 'drinks' ? 'active' : ''}`}
          onClick={() => setActiveTab('drinks')}
        >
          <i className="fas fa-wine-glass"></i> Cold Drinks
        </button>
      </div>

      {/* Cart Icon */}
      {(activeTab === 'food' || activeTab === 'drinks') && (
        <div className="cart-icon-container">
          <button
            onClick={() => setShowCart(!showCart)}
            className="cart-icon-btn"
          >
            <i className="fas fa-shopping-cart"></i>
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </button>
        </div>
      )}

      {cartError && <div className="error-message">{cartError}</div>}

      <div className="tab-content">
        {/* Hotels Tab */}
        {activeTab === 'hotels' && (
          <div className="hotels-section">
            <h2>Book a Hotel</h2>
            <div className="search-section">
              <form onSubmit={handleSearch} className="search-form">
                <div className="form-group">
                  <label>Destination</label>
                  <input
                    type="text"
                    name="destination"
                    value={filters.destination}
                    onChange={handleFilterChange}
                    placeholder="Enter city or hotel name"
                  />
                </div>
                <div className="form-group">
                  <label>Check-in Date</label>
                  <input
                    type="date"
                    name="checkInDate"
                    value={filters.checkInDate}
                    onChange={handleFilterChange}
                  />
                </div>
                <div className="form-group">
                  <label>Check-out Date</label>
                  <input
                    type="date"
                    name="checkOutDate"
                    value={filters.checkOutDate}
                    onChange={handleFilterChange}
                  />
                </div>
                <div className="form-group">
                  <label>Guests</label>
                  <select name="guests" value={filters.guests} onChange={handleFilterChange}>
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn btn-primary">
                  <i className="fas fa-search"></i> Search
                </button>
              </form>
            </div>

            {errors.hotels && <div className="error-message">{errors.hotels}</div>}
            {loading.hotels ? (
              <p>Loading hotels...</p>
            ) : (
              <div className="items-grid">
                {hotels.length === 0 && <div className="no-results"><p>No hotels found.</p></div>}
                {hotels.map(hotel => (
                  <div key={hotel.id} className="item-card">
                    <div className="card-image">
                      <img src={hotel.image} alt={hotel.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div className="card-content">
                      <h3>{hotel.name}</h3>
                      <p className="location"><i className="fas fa-map-marker-alt"></i> {hotel.location}</p>
                      <p className="description">{hotel.description}</p>
                      <div className="amenities">
                        {(Array.isArray(hotel.amenities) ? hotel.amenities : JSON.parse(hotel.amenities || '[]')).map((amenity, idx) => (
                          <span key={idx} className="amenity-tag">{amenity}</span>
                        ))}
                      </div>
                      <div className="card-footer">
                        <div className="rating">
                          <span className="stars">⭐ {hotel.rating}</span>
                          <span className="price">${hotel.price}/night</span>
                        </div>
                        <button
                          onClick={() => handleBookHotel(hotel)}
                          className="btn btn-primary btn-small"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Rooms Tab */}
        {activeTab === 'rooms' && (
          <div className="rooms-section">
            <h2>Select a Room</h2>
            <div className="filter-section">
              <h3>Filter Rooms</h3>
              <div className="filters">
                <div className="filter-group">
                  <label>Room Type</label>
                  <select name="roomType" value={filters.roomType} onChange={handleFilterChange}>
                    <option value="all">All Types</option>
                    <option value="single">Single Room</option>
                    <option value="double">Double Room</option>
                    <option value="twin">Twin Room</option>
                    <option value="deluxe">Deluxe Room</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label>Max Price: ${filters.priceRange}</label>
                  <input
                    type="range"
                    name="priceRange"
                    min="50"
                    max="300"
                    value={filters.priceRange}
                    onChange={handleFilterChange}
                  />
                </div>
                <div className="filter-group">
                  <label>Guests</label>
                  <select name="guests" value={filters.guests} onChange={handleFilterChange}>
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {errors.rooms && <div className="error-message">{errors.rooms}</div>}
            {loading.rooms ? (
              <p>Loading rooms...</p>
            ) : (
              <div className="items-grid">
                {rooms.length > 0 ? (
                  rooms.map(room => (
                    <div key={room.id} className="item-card">
                      <div className="card-image">
                        <img src={room.image} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div className="card-content">
                        <h3>{room.name}</h3>
                        <div className="room-details">
                          <span><i className="fas fa-users"></i> {room.guests} Guest(s)</span>
                          <span><i className="fas fa-ruler"></i> {room.size}</span>
                        </div>
                        <div className="amenities">
                          {(Array.isArray(room.amenities) ? room.amenities : JSON.parse(room.amenities || '[]')).map((amenity, idx) => (
                            <span key={idx} className="amenity-tag">{amenity}</span>
                          ))}
                        </div>
                        <div className="card-footer">
                          <span className="price">${room.price}/night</span>
                          <button
                            onClick={() => handleBookRoom(room)}
                            className="btn btn-primary btn-small"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-results">
                    <p>No rooms found matching your criteria.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Food Tab */}
        {activeTab === 'food' && (
          <div className="food-section">
            <h2>Order Food</h2>
            <div className="category-filters">
              {['all', 'main', 'salad', 'pizza', 'pasta', 'appetizer'].map(cat => (
                <button
                  key={cat}
                  className={`category-btn ${filters.foodCategory === cat ? 'active' : ''}`}
                  onClick={() => setFilters({ ...filters, foodCategory: cat })}
                >
                  {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>

            {errors.food && <div className="error-message">{errors.food}</div>}

            <div className="food-container">
              {loading.food ? (
                <p>Loading food items...</p>
              ) : (
                <div className="items-grid">
                  {foodItems.map(item => (
                    <div key={item.id} className="item-card">
                      <div className="card-image"><img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                      <div className="card-content">
                        <h3>{item.name}</h3>
                        <p className="description">{item.description}</p>
                        <p className="prep-time"><i className="fas fa-clock"></i> {item.preparation_time}</p>
                        <div className="card-footer">
                          <span className="price">${Number(item.price).toFixed(2)}</span>
                          <button
                            onClick={() => handleAddToCart(item, 'food')}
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

              {/* Food Cart */}
              {showCart && (
                <div className="cart-sidebar">
                  <h3>Your Order</h3>
                  {foodCartItems.length > 0 ? (
                    <>
                      <div className="cart-items">
                        {foodCartItems.map(item => (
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
                        <div className="summary-row total">
                          <span>Total:</span>
                          <span>${foodCartItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)}</span>
                        </div>
                      </div>
                      <button onClick={handleOrderSubmit} className="btn btn-primary btn-full">
                        Place Order
                      </button>
                    </>
                  ) : (
                    <p className="empty-cart">Your order is empty</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Cold Drinks Tab */}
        {activeTab === 'drinks' && (
          <div className="drinks-section">
            <h2>Cold Drinks</h2>
            <div className="category-filters">
              {['all', 'juice', 'soda', 'tea', 'water'].map(cat => (
                <button
                  key={cat}
                  className={`category-btn ${filters.drinkCategory === cat ? 'active' : ''}`}
                  onClick={() => setFilters({ ...filters, drinkCategory: cat })}
                >
                  {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>

            {errors.drinks && <div className="error-message">{errors.drinks}</div>}

            <div className="food-container">
              {loading.drinks ? (
                <p>Loading drinks...</p>
              ) : (
                <div className="items-grid">
                  {coldDrinks.map(drink => (
                    <div key={drink.id} className="item-card">
                      <div className="card-image"><img src={drink.image} alt={drink.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                      <div className="card-content">
                        <h3>{drink.name}</h3>
                        <p className="description">{drink.description}</p>
                        <p className="size"><i className="fas fa-glass-water"></i> {drink.size}</p>
                        <div className="card-footer">
                          <span className="price">${Number(drink.price).toFixed(2)}</span>
                          <button
                            onClick={() => handleAddToCart(drink, 'drink')}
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

              {/* Drinks Cart */}
              {showCart && (
                <div className="cart-sidebar">
                  <h3>Your Order</h3>
                  {drinkCartItems.length > 0 ? (
                    <>
                      <div className="cart-items">
                        {drinkCartItems.map(item => (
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
                        <div className="summary-row total">
                          <span>Total:</span>
                          <span>${drinkCartItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)}</span>
                        </div>
                      </div>
                      <button onClick={handleOrderSubmit} className="btn btn-primary btn-full">
                        Place Order
                      </button>
                    </>
                  ) : (
                    <p className="empty-cart">Your order is empty</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Hotel / Room Booking Modal */}
      {showBookingModal && bookingData && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowBookingModal(false)}>
              <i className="fas fa-times"></i>
            </button>
            <h2>Confirm Booking</h2>
            <div className="booking-details">
              <p><strong>{bookingType === 'hotel' ? 'Hotel' : 'Room'}:</strong> {bookingData.name}</p>
              {bookingType === 'hotel' && <p><strong>Location:</strong> {bookingData.location}</p>}
              <p><strong>Price:</strong> ${bookingData.price} per night</p>
              <p><strong>Check-in:</strong> {filters.checkInDate || 'Not selected'}</p>
              <p><strong>Check-out:</strong> {filters.checkOutDate || 'Not selected'}</p>
              <p><strong>Guests:</strong> {filters.guests}</p>
              {bookingType === 'hotel' && <p><strong>Rooms:</strong> {filters.rooms}</p>}
            </div>
            {bookingError && <div className="error-message">{bookingError}</div>}
            <div className="modal-buttons">
              <button onClick={handleConfirmBooking} className="btn btn-primary" disabled={bookingLoading}>
                {bookingLoading ? 'Booking...' : 'Confirm Booking'}
              </button>
              <button onClick={() => setShowBookingModal(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
