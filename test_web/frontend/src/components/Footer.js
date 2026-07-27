import React from 'react';
import '../styles/components.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About HotelHub</h3>
          <p>Your trusted partner for hotel bookings and food ordering services.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/signup">Sign Up</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: info@hotelHub.com</p>
          <p>Phone: +1 (555) 123-4567</p>
        </div>
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <button type="button" className="social-link" aria-label="Facebook"><i className="fab fa-facebook"></i></button>
            <button type="button" className="social-link" aria-label="Twitter"><i className="fab fa-twitter"></i></button>
            <button type="button" className="social-link" aria-label="Instagram"><i className="fab fa-instagram"></i></button>
            <button type="button" className="social-link" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 HotelHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
