import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/components.css';

function Navbar({ isLoggedIn, userData, onLogout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <i className="fas fa-hotel"></i> HotelHub
        </Link>
        
        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <i className="fas fa-bars"></i>
        </button>

        <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-links">Home</Link>
          </li>
          {isLoggedIn ? (
            <>
              <li className="nav-item">
                <Link to="/hotels" className="nav-links">Hotels</Link>
              </li>
              <li className="nav-item">
                <Link to="/rooms" className="nav-links">Rooms</Link>
              </li>
              <li className="nav-item">
                <Link to="/food" className="nav-links">Food Order</Link>
              </li>
              <li className="nav-item user-info">
                <span className="user-name">Hi, {userData?.name || 'User'}</span>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-links">Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/signup" className="nav-links signup-link">Sign Up</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
