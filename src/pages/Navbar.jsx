// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972


import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar-container">
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link className="navbar-brand" to="/">
          Sentiment Chat
        </Link>

        <div className="navbar-buttons">
          {token ? (
            <div className="navbar-auth">
              <span className="navbar-username">
                👋 Hello, <strong>{username}</strong>
              </span>
              <button onClick={handleLogout} className="navbar-btn logout">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="navbar-btn login">
                Login
              </Link>
              <Link to="/register" className="navbar-btn register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
