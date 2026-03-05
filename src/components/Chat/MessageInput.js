// src/components/Chat/MessageInput.jsx

// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

import React, { useState, useRef, useEffect } from 'react';
import '../../pages/chatroom.css';
import { refreshAccessToken } from '../../utils/authorizedFetch';
import { getValidToken } from '../../utils/authorizedFetch'; 



// const MessageInput = ({ onSend }) => {
const MessageInput = ({ onSend, onCheckSentiment, sentimentResult, setFlashMessage }) => {
  const [text, setText] = useState(''); // Stores the user's typed message
  const [sentiment, setSentiment] = useState(null); // Stores sentiment result from "Check Sentiment"
  const inputRef = useRef(null); // Ref to focus input field
  const sentimentEndRef = useRef(null);


  const handleSend = async () => {
    if (!text.trim()) return;
    await onSend(text.trim()); // Always send trimmed text
    setText(''); // Clear the input field
    setSentiment(null); // Clear sentiment when sending a message
    if (inputRef.current) {
      inputRef.current.focus(); // Refocus input field
    }
  };

  const checkSentiment = async () => {
    if (!text.trim()) {
      // if (setFlashMessage) {
      //   setFlashMessage('Please enter a message before checking sentiment.');
      //   setTimeout(() => setFlashMessage(''), 3000);
      // }
      return;
    }
  
    try {
      const validToken = await getValidToken(); // handles refresh inside
  
      const res = await fetch('http://54.206.156.195:8000/api/messages/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${validToken}`
        },
        body: JSON.stringify({ content: text })
      });
  
      if (res.ok) {
        const result = await res.json();
        setSentiment((result.sentiment || result).toLowerCase());
      } else {
        if (setFlashMessage) {
          setFlashMessage('Sentiment analysis failed. Please try again.');
          setTimeout(() => setFlashMessage(''), 3000);
        }
      }
    } catch (error) {
      console.error('Sentiment analysis error:', error);
      // Show login prompt if no token
      if (error.message && error.message.toLowerCase().includes('no valid token')) {
        if (setFlashMessage) {
          setFlashMessage('⚠️ Please log in to analyze sentiment.');
          setTimeout(() => setFlashMessage(''), 3000);
        }
        return;
      }
          

      if (setFlashMessage) {
        setFlashMessage('❌ Failed to analyze sentiment. Please check your connection.');
        setTimeout(() => setFlashMessage(''), 3000);
      }

    } finally {
      if (inputRef.current) inputRef.current.focus();
    }
  };
  
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus(); // Auto-focus on input when component mounts
    }
  }, []);

  return (
    <div className="mt-3">
      <div className="d-flex">
        <input
          ref={inputRef}
          className="form-control me-2"
          style={{ outline: 'none', boxShadow: 'none' }}
          placeholder="Type your message"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSentiment(null);           
          }}          
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault(); // Prevent newline on Enter
              handleSend(); // Send message on Enter
            }
            if (
              (e.altKey || e.metaKey) && 
              e.key.toLowerCase() === 's'
            ) {
              e.preventDefault();
              checkSentiment();
            }            
          }}
        />
        <button className="chat-send-btn me-2" onClick={handleSend}>
          Send
        </button>
        <button className="chat-sentiment-btn" onClick={checkSentiment}>
          Check Sentiment
        </button>
      </div>

      {/* Move sentiment display below input */}
      {text.trim() && sentiment && (
        <div
          className="mt-2"
          style={{
            padding: '0.1rem',
            borderRadius: '0.5rem',
            fontWeight: 500,
            fontSize: '1rem',
            display: 'inline-block',
            marginTop: '0.1rem',
            backgroundColor:
            sentiment === 'very_positive'
              ? '#d7ffe4'
              : sentiment === 'positive'
              ? '#e6f7e6'
              : sentiment === 'neutral'
              ? '#fff9db'
              : sentiment === 'negative'
              ? '#ffe6e6'
              : sentiment === 'very_negative'
              ? '#ffdae2'
              : '#f0f0f0',
            
            border: `1px solid ${
              sentiment === 'very_positive'
                ? '#d7ffe4'
                : sentiment === 'positive'
                ? '#8ccf8c'
                : sentiment === 'neutral'
                ? '#e0c87a'
                : sentiment === 'negative'
                ? '#e08b8b'
                : sentiment === 'very_negative'
                ? '#ffdae2'
                : '#cccccc'
            }`,

            color:
            sentiment === 'very_positive'
              ? '#1b75a8'
              : sentiment === 'positive'
              ? '#2e7d32'
              : sentiment === 'neutral'
              ? '#947600'
              : sentiment === 'negative'
              ? '#a94442'
              : sentiment === 'very_negative'
              ? '#9c1f1f'
              : '#555555'
          }}
        >
          <span style={{ marginRight: '0.5rem' }}>
            {sentiment === 'very_positive'
              ? '💚'
              : sentiment === 'positive'
              ? '🧚'
              : sentiment === 'neutral'
              ? '😐'
              : sentiment === 'negative'
              ? '🥀'
              : sentiment === 'very_negative'
              ? '❗'
              : '❓'}
          </span>
          Sentiment: {sentiment}

        </div>
      )}
    </div>

  );
};

export default MessageInput;
