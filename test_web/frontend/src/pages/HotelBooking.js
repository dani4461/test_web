import React, { useState, useEffect, useCallback } from 'react';
import '../styles/pages.css';
import { getHotels, bookHotel } from '../services/hotelService';

function HotelBooking() {
  const [filters, setFilters] = useState({
    destination: '',
    checkInDate: '',
    checkOutDate: '',
    guests: 1,
    rooms: 1
  });

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showBooking, setShowBooking] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');

  const fetchHotels = useCallback(() => {
    setLoading(true);
    setError('');
    getHotels({ destination: filters.destination })
      .then(data => setHotels(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [filters.destination]);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBookHotel = (hotel) => {
    setBookingData(hotel);
    setBookingError('');
    setShowBooking(true);
  };

  const handleConfirmBooking = async () => {
    setBookingLoading(true);
    setBookingError('');
    try {
      const result = await bookHotel(bookingData.id, {
        checkIn: filters.checkInDate || undefined,
        checkOut: filters.checkOutDate || undefined,
        guests: filters.guests,
        rooms: filters.rooms
      });
      alert(`Hotel booking confirmed for ${bookingData.name}!\nCheck-in: ${filters.checkInDate || 'N/A'}\nCheck-out: ${filters.checkOutDate || 'N/A'}\nTotal: $${Number(result.totalPrice).toFixed(2)}`);
      setShowBooking(false);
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

  const parseAmenities = (amenities) => (Array.isArray(amenities) ? amenities : JSON.parse(amenities || '[]'));

  return (
    <div className="booking-page">
      <div className="page-header">
        <h1>Book Your Hotel</h1>
        <p>Find and reserve the perfect hotel for your stay</p>
      </div>

      {/* Search Section */}
      <section className="search-section">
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

          <div className="form-group">
            <label>Rooms</label>
            <select name="rooms" value={filters.rooms} onChange={handleFilterChange}>
              {[1, 2, 3, 4, 5].map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            <i className="fas fa-search"></i> Search Hotels
          </button>
        </form>
      </section>

      {/* Hotels Grid */}
      <section className="hotels-section">
        <h2>Available Hotels</h2>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <p>Loading hotels...</p>
        ) : (
          <div className="hotels-grid">
            {hotels.length === 0 && (
              <div className="no-results"><p>No hotels found matching your search.</p></div>
            )}
            {hotels.map(hotel => (
              <div key={hotel.id} className="booking-card">
                <div className="card-image">
                  <img src={hotel.image} alt={hotel.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="card-content">
                  <h3>{hotel.name}</h3>
                  <p className="location"><i className="fas fa-map-marker-alt"></i> {hotel.location}</p>
                  <p className="description">{hotel.description}</p>

                  <div className="amenities">
                    {parseAmenities(hotel.amenities).map((amenity, idx) => (
                      <span key={idx} className="amenity-tag">{amenity}</span>
                    ))}
                  </div>

                  <div className="card-footer">
                    <div className="rating-price">
                      <div className="rating">
                        <span className="stars">⭐ {hotel.rating}</span>
                        <span className="reviews">({hotel.reviews} reviews)</span>
                      </div>
                      <div className="price">
                        <span className="amount">${hotel.price}</span>
                        <span className="per-night">/night</span>
                      </div>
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
      </section>

      {/* Booking Modal */}
      {showBooking && (
        <div className="modal-overlay" onClick={() => setShowBooking(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowBooking(false)}>
              <i className="fas fa-times"></i>
            </button>
            <h2>Confirm Booking</h2>
            <div className="booking-details">
              <p><strong>Hotel:</strong> {bookingData?.name}</p>
              <p><strong>Location:</strong> {bookingData?.location}</p>
              <p><strong>Price:</strong> ${bookingData?.price} per night</p>
              <p><strong>Check-in:</strong> {filters.checkInDate || 'Not selected'}</p>
              <p><strong>Check-out:</strong> {filters.checkOutDate || 'Not selected'}</p>
              <p><strong>Guests:</strong> {filters.guests}</p>
              <p><strong>Rooms:</strong> {filters.rooms}</p>
            </div>
            {bookingError && <div className="error-message">{bookingError}</div>}
            <div className="modal-buttons">
              <button onClick={handleConfirmBooking} className="btn btn-primary" disabled={bookingLoading}>
                {bookingLoading ? 'Booking...' : 'Confirm Booking'}
              </button>
              <button onClick={() => setShowBooking(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HotelBooking;
