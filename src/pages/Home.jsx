// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FlashMessage from '../components/UI/FlashMessage';
import { getValidToken } from '../utils/authorizedFetch';



const cardImages = [
  `${process.env.PUBLIC_URL}/img/card1.jpg`,
  `${process.env.PUBLIC_URL}/img/card2.jpg`,
  `${process.env.PUBLIC_URL}/img/card3.jpg`,
  `${process.env.PUBLIC_URL}/img/card4.jpg`,
  `${process.env.PUBLIC_URL}/img/card5.jpg`,
  `${process.env.PUBLIC_URL}/img/card6.jpg`,
];


const Home = () => {
  const navigate = useNavigate();
  const [currentCard, setCurrentCard] = useState(0);
  const [startAnimation, setStartAnimation] = useState(false);
  const [flashMessage, setFlashMessage] = useState('');

  const enterChatroom = async () => {
    const token = localStorage.getItem('token');
    console.log('[enterChatroom] localStorage token =', token);
  
    if (!token || typeof token !== 'string' || token.trim() === '') {
      localStorage.clear();
      navigate('/login');
      return;
    }
  
    try {
      const validToken = await getValidToken(navigate);
      const res = await fetch('http://54.206.156.195:8000/api/messages/getchatroom', {
        headers: {
          Authorization: `Bearer ${validToken}`,
          'Content-Type': 'application/json'
        }
      });
  
      const data = await res.json();
      console.log('[enterChatroom] chatroom fetch status:', res.status, 'data:', data);
  
      if (res.status === 401) throw new Error('Unauthorized');
  
      // ✅ Case 1: data is array of rooms
      if (Array.isArray(data) && data.length > 0) {
        return navigate(`/chat/${data[0].id}`);
      }
  
      // ✅ Case 2: single chatroom object returned
      if (data && typeof data === 'object' && 'id' in data) {
        return navigate(`/chat/${data.id}`);
      }
  
      // ❌ Invalid or empty
      console.warn('No chatrooms available');
      setFlashMessage('No chatrooms available. Please try again later.');
    } catch (err) {
      console.error('enterChatroom error:', err.message);
      if (err.message === 'Unauthorized') {
        setFlashMessage('Your session has expired. Please log in again.');
        setTimeout(() => {
          setFlashMessage('');
          localStorage.clear();
          navigate('/login');
        }, 2000);
      } else {
        setFlashMessage('Unexpected error. Please try again later.');
      }
    }
  };
  
  
  
  

  useEffect(() => {
    const timer = setTimeout(() => setStartAnimation(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (startAnimation) {
      const interval = setInterval(() => {
        setCurrentCard((prev) => (prev + 1) % cardImages.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [startAnimation]);

  return (
    <>
      <FlashMessage message={flashMessage} onClose={() => setFlashMessage('')} />
  
      <div
        className="home-container"
        style={{
          minHeight: '100vh',
          width: '100%',
          backgroundColor: '#f9fafb',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: '15rem',
          paddingLeft: '8rem',
          boxSizing: 'border-box',
          gap: '2rem',
        }}
      >
        {/* Left Text */}
        <div
          className="home-text"
          style={{
            flex: '1 1 500px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            paddingTop: '-5rem',
            marginLeft: '2rem',
            textAlign: 'left',
          }}
        >
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              color: '#111827',
            }}
          >
            Welcome to Sentiment Chat
          </h1>
          <p
            style={{
              fontSize: '1.5rem',
              color: '#6b7280',
              marginBottom: '2rem',
            }}
          >
            Connect emotionally. Chat intelligently.
          </p>
          <div className="home-buttons" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={enterChatroom}
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: '600',
                borderRadius: '8px',
                backgroundColor: '#6366f1',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#4f46e5')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#6366f1')}
            >
              Start Chatting
            </button>
            <button
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: '600',
                borderRadius: '8px',
                border: '2px solid #6366f1',
                backgroundColor: 'transparent',
                color: '#6366f1',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease, color 0.3s ease',
              }}
              onClick={() => {
                const token = localStorage.getItem('token');
                if (token) {
                  navigate('/summary');
                } else {
                  navigate('/login', { state: { from: '/summary' } });
                }
              }}              
              onMouseOver={(e) => {
                e.target.style.backgroundColor = '#6366f1';
                e.target.style.color = '#ffffff';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#6366f1';
              }}
            >
              Summary
            </button>
          </div>
        </div>
  
        {/* Right Image Animation */}
        <div
          className="home-image"
          style={{
            flex: '1 1 500px',
            position: 'relative',
            height: '300px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: '6rem',
            paddingRight: '6rem',
          }}
        >
          {cardImages.map((img, index) => {
            const isCurrent = index === currentCard;
            const isPrevious = (index + 1) % cardImages.length === currentCard;
            const isTwoSteps = (index + 2) % cardImages.length === currentCard;
  
            let style = {
              position: 'absolute',
              width: '500px',
              height: '360px',
              objectFit: 'cover',
              borderRadius: '1rem',
              boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
              transition: 'all 1s ease',
              opacity: 0,
              transform: 'translateY(60px) scale(0.9)',
              zIndex: 1,
            };
  
            if (!startAnimation) {
              if (index === 0) style = { ...style, opacity: 1, transform: 'translateY(0) scale(1)', zIndex: 3 };
              else if (index === 1) style = { ...style, opacity: 0.8, transform: 'translateY(20px) scale(0.95)', zIndex: 2 };
              else if (index === 2) style = { ...style, opacity: 0.5, transform: 'translateY(40px) scale(0.92)', zIndex: 1 };
            } else {
              if (isCurrent) style = { ...style, opacity: 1, transform: 'translateY(0) scale(1)', zIndex: 3 };
              else if (isPrevious) style = { ...style, opacity: 0.6, transform: 'translateY(20px) scale(0.95)', zIndex: 2 };
              else if (isTwoSteps) style = { ...style, opacity: 0.3, transform: 'translateY(40px) scale(0.92)', zIndex: 1 };
            }
  
            return <img key={index} src={img} alt={`card-${index}`} style={style} />;
          })}
        </div>
      </div>
      <style>
        {`
          @media (max-width: 768px) {
            body {
              overflow-x: hidden;
            }

            .home-container {
              padding-left: 1rem !important;
              padding-right: 1rem !important;
              padding-top: 10rem !important;
              flex-direction: column !important;
              align-items: center !important;
              overflow-x: hidden;
            }

            .home-text {
              margin-left: 0 !important;
              text-align: center !important;
              align-items: center !important;
              justify-content: center !important;
            }

            .home-image {
              padding: 0 !important;
              width: 100%;
              height: 300px !important;
              position: relative !important;
            }

            .home-image img {
              width: 90% !important;
              height: auto !important;
              position: absolute !important;
              left: 50% !important;
              transform: translateX(-50%) !important;
            }
          }
        `}
      </style>



    </>
  );
  

};

export default Home;
