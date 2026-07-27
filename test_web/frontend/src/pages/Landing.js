import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages.css';

function Landing() {
  const features = [
    {
      icon: 'fas fa-building',
      title: 'Find Hotels',
      description: 'Browse and book from thousands of hotels worldwide'
    },
    {
      icon: 'fas fa-door-open',
      title: 'Book Rooms',
      description: 'Choose from various room types and amenities'
    },
    {
      icon: 'fas fa-utensils',
      title: 'Order Food',
      description: 'Enjoy delicious meals delivered to your room'
    }
  ];

  const popularHotels = [
    {
      id: 1,
      name: 'Luxury Heights',
      location: 'New York',
      rating: 4.8,
      price: 150,
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Beach Paradise',
      location: 'Miami',
      rating: 4.7,
      price: 120,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Mountain Resort',
      location: 'Colorado',
      rating: 4.9,
      price: 180,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      name: 'City Central',
      location: 'Los Angeles',
      rating: 4.6,
      price: 130,
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=300&fit=crop'
    }
  ];

  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to HotelHub</h1>
          <p>Book your perfect stay with ease</p>
          <div className="hero-buttons">
            <Link to="/login" className="btn btn-primary">Get Started</Link>
            <Link to="/signup" className="btn btn-secondary">Create Account</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Our Services</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <i className={feature.icon}></i>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Hotels Section */}
      <section className="popular-hotels">
        <h2>Popular Hotels</h2>
        <div className="hotels-grid">
          {popularHotels.map((hotel) => (
            <div key={hotel.id} className="hotel-card">
              <div className="hotel-image"><img src={hotel.image} alt={hotel.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
              <div className="hotel-info">
                <h3>{hotel.name}</h3>
                <p className="location"><i className="fas fa-map-marker-alt"></i> {hotel.location}</p>
                <div className="rating">
                  <span className="stars">⭐ {hotel.rating}</span>
                  <span className="price">${hotel.price}/night</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Book Your Next Stay?</h2>
        <p>Sign up or login to explore amazing deals and offers</p>
        <div className="cta-buttons">
          <Link to="/login" className="btn btn-primary">Login</Link>
          <Link to="/signup" className="btn btn-secondary">Sign Up</Link>
        </div>
      </section>
    </div>
  );
}

export default Landing;
