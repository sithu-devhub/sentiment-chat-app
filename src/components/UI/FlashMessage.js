// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

import React from 'react';

const FlashMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '4.5rem', // below navbar
        right: '1rem',
        backgroundColor: 'rgba(255, 99, 132, 0.15)', // faint fairy red
        color: '#b91c1c', // dark red text for contrast
        padding: '0.75rem 1.25rem',
        borderLeft: '4px solid #f87171', // decorative accent
        borderRadius: '0.375rem',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
        zIndex: 9999,
        fontWeight: 500,
        maxWidth: '90%',
        backdropFilter: 'blur(2px)',
      }}
    >
      {message}
      <button
        onClick={onClose}
        style={{
          marginLeft: '1rem',
          background: 'transparent',
          border: 'none',
          color: '#b91c1c',
          fontSize: '1rem',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
        aria-label="Close"
      >
        ✖
      </button>
    </div>
  );
};

export default FlashMessage;
