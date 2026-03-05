// Author 
// Name: Rabina Shrestha
// Student ID: 22272810

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import './style.css';
import errorMessages from './errormessages';
import TermsAndConditions from './TermsAndConditions';

function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate(location.state?.from || '/', { replace: true });
    }
  }, [navigate, location]);

  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const email = formData.email.trim();
    const username = formData.username.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    // ✅ Validate blank fields
    if (!email || !username || !password || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setError('Password should be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!formData.agreeToTerms) {
      setError('You must agree to the Terms and Conditions');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('http://54.206.156.195:8000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      const data = await res.json();
      console.log("🔍 Register API Response:", data);

      if (res.ok) {
        alert('Registration successful!');
        navigate('/login');
      } else {
        if (data?.error?.code && errorMessages[data.error.code]) {
          setError(errorMessages[data.error.code]);
        } else if (data?.error?.message) {
          setError(data.error.message);
        } else {
          setError('Registration failed. Please try again.');
        }
      }
    } catch (err) {
      console.error('Register error:', err);
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container-register">
      <form onSubmit={handleSubmit} className="form-container">
        <h2>Register</h2>

        <input
          type="text"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="form-control"
        />

        <input
          type="text"
          placeholder="Username"
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          className="form-control"
        />

        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="form-control"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          className="form-control"
        />

        <div className="form-check">
          <input
            type="checkbox"
            className="form-check-input"
            checked={formData.agreeToTerms}
            onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
          />
          <label className="form-check-label">
            I agree to the{' '}
            <span
              onClick={() => setShowTermsModal(true)}
              style={{ color: 'blue', cursor: 'pointer' }}
            >
              Terms and Conditions
            </span>
          </label>
        </div>

        {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}

        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>

        <div className="toggle">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </form>

      {showTermsModal && (
        <div className="terms-modal">
          <div className="terms-modal-card">
            <button className="close-button" onClick={() => setShowTermsModal(false)}>X</button>
            <TermsAndConditions />
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;
