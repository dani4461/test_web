import React, { useState, useEffect, useCallback } from 'react';
import '../styles/pages.css';
import { getRooms, bookRoom } from '../services/roomService';

function RoomBooking() {
  const [filters, setFilters] = useState({
    roomType: 'all',
    priceRange: 300,
    guests: 1
  });

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingModal, setBookingModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({ checkInDate: '', checkOutDate: '' });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');

  const fetchRooms = useCallback(() => {
    setLoading(true);
    setError('');
    getRooms({ type: filters.roomType, maxPrice: filters.priceRange, guests: filters.guests })
      .then(data => setRooms(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [filters.roomType, filters.priceRange, filters.guests]);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBookRoom = (room) => {
    setSelectedRoom(room);
    setBookingError('');
    setBookingModal(true);
  };

  const handleConfirmBooking = async () => {
    setBookingLoading(true);
    setBookingError('');
    try {
      const result = await bookRoom(selectedRoom.id, {
        checkIn: bookingDetails.checkInDate || undefined,
        checkOut: bookingDetails.checkOutDate || undefined,
        guests: filters.guests
      });
      alert(`Room booking confirmed for ${selectedRoom.name}!\nTotal: $${Number(result.totalPrice).toFixed(2)}`);
      setBookingModal(false);
    } catch (err) {
      setBookingError(err.message);
    } finally {
      setBookingLoading(false);
    }
  };

  const parseAmenities = (amenities) => (Array.isArray(amenities) ? amenities : JSON.parse(amenities || '[]'));

  return (
    <div className="booking-page">
      <div className="page-header">
        <h1>Room Booking</h1>
        <p>Choose the perfect room for your stay</p>
      </div>

      {/* Filter Section */}
      <section className="filter-section">
        <h2>Filter Rooms</h2>
        <div className="filters">
          <div className="filter-group">
            <label>Room Type</label>
            <select name="roomType" value={filters.roomType} onChange={handleFilterChange}>
              <option value="all">All Types</option>
              <option value="single">Single Room</option>
              <option value="double">Double Room</option>
              <option value="twin">Twin Room</option>
              <option value="deluxe">Deluxe Room</option>
              <option value="suite">Suite</option>
              <option value="penthouse">Penthouse</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Max Price per Night: ${filters.priceRange}</label>
            <input
              type="range"
              name="priceRange"
              min="50"
              max="500"
              value={filters.priceRange}
              onChange={handleFilterChange}
            />
          </div>

          <div className="filter-group">
            <label>Number of Guests</label>
            <select name="guests" value={filters.guests} onChange={handleFilterChange}>
              {[1, 2, 3, 4, 5, 6].map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="rooms-section">
        <h2>Available Rooms ({rooms.length})</h2>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <p>Loading rooms...</p>
        ) : (
          <div className="rooms-grid">
            {rooms.length > 0 ? (
              rooms.map(room => (
                <div key={room.id} className="room-card">
                  <div className="room-image">
                    <img src={room.image} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="room-content">
                    <h3>{room.name}</h3>
                    <div className="room-details">
                      <span><i className="fas fa-users"></i> {room.guests} Guest(s)</span>
                      <span><i className="fas fa-ruler"></i> {room.size}</span>
                    </div>
                    <p className="description">{room.description}</p>

                    <div className="amenities">
                      {parseAmenities(room.amenities).map((amenity, idx) => (
                        <span key={idx} className="amenity-tag">{amenity}</span>
                      ))}
                    </div>

                    <div className="room-footer">
                      <div className="price">
                        <span className="amount">${room.price}</span>
                        <span className="per-night">/night</span>
                      </div>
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
                <p>No rooms found matching your criteria. Try adjusting the filters.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Booking Modal */}
      {bookingModal && selectedRoom && (
        <div className="modal-overlay" onClick={() => setBookingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setBookingModal(false)}>
              <i className="fas fa-times"></i>
            </button>
            <h2>Confirm Room Booking</h2>
            <div className="booking-details">
              <p><strong>Room Type:</strong> {selectedRoom.name}</p>
              <p><strong>Size:</strong> {selectedRoom.size}</p>
              <p><strong>Capacity:</strong> Up to {selectedRoom.guests} guests</p>
              <p><strong>Price:</strong> ${selectedRoom.price} per night</p>
              <div className="amenities-list">
                <strong>Amenities:</strong>
                <div>
                  {parseAmenities(selectedRoom.amenities).map((amenity, idx) => (
                    <span key={idx} className="amenity-item">
                      <i className="fas fa-check"></i> {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Check-in Date</label>
              <input
                type="date"
                value={bookingDetails.checkInDate}
                onChange={(e) => setBookingDetails(prev => ({ ...prev, checkInDate: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Check-out Date</label>
              <input
                type="date"
                value={bookingDetails.checkOutDate}
                onChange={(e) => setBookingDetails(prev => ({ ...prev, checkOutDate: e.target.value }))}
              />
            </div>

            {bookingError && <div className="error-message">{bookingError}</div>}

            <div className="modal-buttons">
              <button onClick={handleConfirmBooking} className="btn btn-primary" disabled={bookingLoading}>
                {bookingLoading ? 'Booking...' : 'Confirm Booking'}
              </button>
              <button onClick={() => setBookingModal(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RoomBooking;
