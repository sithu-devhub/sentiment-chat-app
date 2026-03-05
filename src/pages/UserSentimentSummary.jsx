// Author 
// Name: Rabina Shrestha
// Student ID: 22272810


import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './style.css';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

function UserSentimentSummary() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login', { state: { from: location.pathname }, replace: true });
    } else {
      fetchSentimentSummary(token);
    }
  }, [navigate, location.pathname]);

  const fetchSentimentSummary = async (token) => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://54.206.156.195:8000/api/summary/user/sentiment', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error('Failed to fetch summary data');

      const result = await res.json();
      setData(result);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const getEmoji = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'very_positive': return '🌟';
      case 'positive': return '😊';
      case 'neutral': return '😐';
      case 'negative': return '😞';
      case 'very_negative': return '💔';
      default: return '❓';
    }
  };

  const handleGoToChat = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://54.206.156.195:8000/api/messages/getchatroom', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const chatroomData = await res.json();
      const chatroomId = chatroomData.id || (Array.isArray(chatroomData) && chatroomData[0]?.id);

      if (chatroomId) {
        navigate(`/chat/${chatroomId}`);
      } else {
        alert('No chatroom found.');
      }
    } catch (err) {
      alert('Failed to get chatroom: ' + err.message);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '2rem' }}>🔄 Loading sentiment summary...</div>;
  }

  if (error) {
    return <div style={{ color: 'red', textAlign: 'center', marginTop: '2rem' }}>❌ Error: {error}</div>;
  }

  const filteredData = data?.sentiment_counts
    ? Object.entries(data.sentiment_counts).filter(
        ([type]) => type.toLowerCase() !== 'unanalyzed'
      )
    : [];

  return (
    <div className="summary-container">
      <div className="summary-header">
        <h2>User Sentiment Summary (Last 24 Hours)</h2>
      </div>

      <div className="card-container">
        <div className="summary-card">
          <h4>Total Messages</h4>
          <p>{data?.total_messages ?? 'N/A'}</p>
        </div>

        <div className="summary-card">
          <h4>Most Common Sentiment</h4>
          <p>{getEmoji(data?.most_common_sentiment)} {data?.most_common_sentiment}</p>
        </div>

        <div className="summary-card">
          <h4>Time Period</h4>
          <p>{data?.period_start ? new Date(data.period_start).toLocaleString() : 'N/A'}</p>
          <p>{data?.period_end ? new Date(data.period_end).toLocaleString() : 'N/A'}</p>
        </div>
      </div>

      <h3 style={{ marginTop: '30px' }}>Sentiment Breakdown</h3>

      <div style={{ width: '100%', height: 400, marginTop: '20px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={filteredData.map(([type, count]) => ({
              sentiment: type,
              count: count,
            }))}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="sentiment" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#04aa6d" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="go-to-chat-container" style={{ textAlign: 'center', marginTop: '40px' }}>
        <button className="go-to-chat-btn" onClick={handleGoToChat}>🚀 Go to Chat</button>
      </div>
    </div>
  );
}

export default UserSentimentSummary;
