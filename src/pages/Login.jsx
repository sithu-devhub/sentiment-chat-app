// Author 
// Name: Rabina Shrestha
// Student ID: 22272810

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import './style.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const from = location.state?.from;
      const redirectPath = from === '/summary' ? '/summary' : '/chat';
      navigate(redirectPath, { replace: true });
    }
  }, [navigate, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.username.trim()) {
      setError('Username is required');
      return;
    }

    if (!formData.password.trim()) {
      setError('Password is required');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('http://54.206.156.195:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.data?.token || !data.data?.refresh_token) {
        const errorDetail = data?.error || data?.detail || data?.message;

        if (typeof errorDetail === 'object' && errorDetail.code && errorDetail.message) {
          throw new Error(errorDetail.message);
        }

        if (typeof errorDetail === 'string') {
          throw new Error(errorDetail);
        }

        if (Array.isArray(errorDetail)) {
          throw new Error(errorDetail.map((e) => e.msg).join('\n'));
        }

        throw new Error('Login failed. Please check your credentials.');
      }

      const token = data.data.token;
      localStorage.setItem('token', token);
      localStorage.setItem('authHeader', `Bearer ${token}`);
      localStorage.setItem('refresh_token', data.data.refresh_token);
      localStorage.setItem('username', data.data.user?.username || '');
      localStorage.setItem('userId', data.data.user?.id || '');

      const chatroomRes = await fetch('http://54.206.156.195:8000/api/messages/getchatroom', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const chatroomData = await chatroomRes.json();
      const chatroomId = chatroomData.id || (Array.isArray(chatroomData) && chatroomData[0]?.id);

      // Connect WebSocket
      const wsUrl = `ws://54.206.156.195:8000/ws/chatroom/${chatroomId}?token=${token}`;
      const socket = new WebSocket(wsUrl);
      socket.onopen = () => {
        console.log('✅ WebSocket connected');
        sessionStorage.setItem('chatSocketOpen', 'true');
      };
      socket.onerror = (err) => {
        console.error('❌ WebSocket error:', err);
      };

      // Redirect after login
      const from = location.state?.from;
      if (from === '/summary') {
        navigate('/summary', { replace: true });
      } else {
        navigate(`/chat/${chatroomId}`, { replace: true });
      }

    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container-login">
      <form onSubmit={handleSubmit} className="form-container">
        <h2>Login</h2>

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

        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}

        <div className="toggle">
          <p>Don't have an account? <Link to="/register">Sign Up</Link></p>
        </div>
      </form>
    </div>
  );
}

export default Login;
