import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import HotelBooking from './pages/HotelBooking';
import RoomBooking from './pages/RoomBooking';
import FoodOrdering from './pages/FoodOrdering';
import { isAuthenticated, getStoredUser, logout, getMe } from './services/authService';
import './styles/App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    // On load, if a token is stored, trust it optimistically and verify with the API.
    const storedUser = getStoredUser();
    if (isAuthenticated() && storedUser) {
      setIsLoggedIn(true);
      setUserData(storedUser);

      // Verify the token is still valid; if not, log the user out silently.
      getMe().catch(() => {
        logout();
        setIsLoggedIn(false);
        setUserData(null);
      });
    }
    setCheckingAuth(false);
  }, []);

  const handleLogin = (data) => {
    setIsLoggedIn(true);
    setUserData(data);
  };

  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
    setUserData(null);
  };

  const handleSignup = (data) => {
    setIsLoggedIn(true);
    setUserData(data);
  };

  if (checkingAuth) {
    return null;
  }

  const ProtectedRoute = ({ component: Component }) => {
    return isLoggedIn ? Component : <Navigate to="/login" />;
  };

  return (
    <Router>
      <div className="app">
        <Navbar isLoggedIn={isLoggedIn} userData={userData} onLogout={handleLogout} />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/signup" element={<Signup onSignup={handleSignup} />} />
            <Route path="/dashboard" element={<ProtectedRoute component={<Dashboard userData={userData} />} />} />
            <Route path="/hotels" element={<ProtectedRoute component={<HotelBooking />} />} />
            <Route path="/rooms" element={<ProtectedRoute component={<RoomBooking />} />} />
            <Route path="/food" element={<ProtectedRoute component={<FoodOrdering />} />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
