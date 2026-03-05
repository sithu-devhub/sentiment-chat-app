// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

import React, { useEffect, useRef } from 'react';

const getFairySentimentStyles = (sentimentRaw) => {
  const sentiment = sentimentRaw?.toLowerCase();
  switch (sentiment) {
    case 'very_positive':
      return { background: '#d7ffe4', border: '#32ba7c', emoji: '💚', color: '#165943' };
    case 'positive':
      return { background: '#f0fdf4', border: '#9ae6b4', emoji: '🧚', color: '#2e7d32' };
    case 'neutral':
      return { background: '#fffaf0', border: '#f6e05e', emoji: '😐', color: '#947600' };
    case 'negative':
      return { background: '#fff0f3', border: '#fc8181', emoji: '🥀', color: '#a94442' };
    case 'very_negative':
      return { background: '#ffdae2', border: '#e63946', emoji: '❗', color: '#7f1d1d' };
    case 'pending':
      return { background: '#edf2f7', border: '#a0aec0', emoji: '⌛', color: '#555' };
    case 'not_calculated':
      return { background: '#f8f9fa', border: '#e2e8f0', emoji: '❓', color: '#555' };
    default:
      return { background: '#f8f9fa', border: '#ccc', emoji: '❓', color: '#555' };
  }
};


const MessageList = ({ messages = [], currentUserId }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Ensure messages are sorted chronologically (old to new)
  const sortedMessages = [...messages].sort(
    (a, b) => new Date(a.created_at) - new Date(b.created_at)
  );

  return (
    <div
      className="mt-3"
      style={{
        maxHeight: '65vh',
        overflowY: 'auto',
        overflowX: 'hidden',
        paddingRight: '4px',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <style>
        {`div::-webkit-scrollbar { display: none; }`}
      </style>

      {sortedMessages.length > 0 ? (
        sortedMessages.map((msg) => {
          const isMe = msg.user_id === currentUserId;
          // const { background, border, emoji } = isMe
          //   ? getFairySentimentStyles(msg.sentiment)
          //   : { background: '#ffffff', border: '#eeeeee', emoji: '' };
          const { background, border, emoji, color } = isMe
            ? getFairySentimentStyles(msg.sentiment)
            : { background: '#ffffff', border: '#eeeeee', emoji: '', color: '#000' };


          return (
            <div
              key={msg.id || msg.localId || `${msg.user_id}-${msg.created_at}`}
              style={{
                display: 'flex',
                justifyContent: isMe ? 'flex-end' : 'flex-start',
                marginBottom: '0.5rem',
                width: '100%',
                paddingRight: isMe ? '5%' : '20%',
                paddingLeft: isMe ? '20%' : '5%',
              }}
            >
              <div
                style={{
                  maxWidth: '70%',
                  padding: '0.75rem 1rem',
                  borderRadius: '1rem',
                  backgroundColor: background,
                  color: color,
                  border: `1px solid ${border}`,
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
                  textAlign: isMe ? 'right' : 'left',
                  fontFamily: `'Segoe UI', 'Poppins', 'Arial', sans-serif'`
                }}
              >
                <strong>{isMe ? 'You' : msg.username}:</strong> {msg.content}

                {isMe && (
                  <div
                    className="small text-muted mt-1"
                    style={{
                      whiteSpace: 'nowrap',
                      overflow: 'auto',
                      textOverflow: 'clip',
                      fontSize: '0.8rem',
                      maxWidth: '100%'
                    }}
                  >
                    {/* Sentiment: {emoji} {msg.sentiment || 'Unknown'} */}
                    Sentiment: {emoji} {msg.sentiment?.replace(/_/g, ' ') || 'Unknown'}
                  </div>
                )}
              </div>
            </div>
          );
        })
      ) : (
        <p style={{ textAlign: 'center', color: '#aaa' }}>No messages yet.</p>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
