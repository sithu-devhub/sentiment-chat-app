
// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

import React, { useEffect, useState, useRef } from 'react';
import { authorizedFetch, getValidToken } from '../utils/authorizedFetch';
import { refreshAccessToken } from '../utils/authorizedFetch';
import { jwtDecode } from 'jwt-decode';
import { useParams, useNavigate } from 'react-router-dom';
import MessageList from '../components/Chat/MessageList';
import MessageInput from '../components/Chat/MessageInput';
import FlashMessage from '../components/UI/FlashMessage';



const ChatroomPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();

  const [token, setToken] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [roomName, setRoomName] = useState('');
  const [messages, setMessages] = useState([]);
  const [inputSentiment, setInputSentiment] = useState(null);
  const [flashMessage, setFlashMessage] = useState('');


  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);
  const messageListRef = useRef(null);

  const currentUserId = localStorage.getItem('userId');
  

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken || typeof storedToken !== 'string' || storedToken.trim() === '') {
      navigate('/login', { replace: true });
    } else {
      setToken(storedToken);
      setAuthChecked(true);
    }
  }, [navigate]);

  useEffect(() => {
    if (!authChecked) return;
  
    const fetchChatroom = async () => {
      try {
        const res = await authorizedFetch('http://54.206.156.195:8000/api/messages/getchatroom');
        const data = await res.json();
        const chatroom = Array.isArray(data)
          ? data.find(room => String(room.id) === String(roomId))
          : String(data.id) === String(roomId) ? data : null;
        setRoomName(chatroom ? chatroom.name : 'Unknown Chatroom');
      } catch (err) {
        console.error('Error fetching chatroom:', err);
        setRoomName('Error fetching chatroom');
      }
    };
  
    const fetchSavedMessages = async () => {
      try {
        const res = await authorizedFetch(`http://54.206.156.195:8000/api/messages/getmessages?skip=0&limit=50`);
        const data = await res.json();
        if (!Array.isArray(data)) {
          console.error('[ERROR] Expected array of messages, got:', data);
          return;
        }
        const roomMessages = data.filter(msg => String(msg.chatroom_id) === String(roomId));
        setMessages(roomMessages);
      } catch (err) {
        console.error('Failed to fetch messages:', err);
      }
    };
  
    const initializeSocket = async (validToken) => {
      const socket = new WebSocket(`ws://54.206.156.195:8000/api/chat/connect?token=${validToken}`);
      socketRef.current = socket;
  
      socket.onopen = () => console.log('[WEBSOCKET] Connected');
  
      socket.onmessage = (event) => {
        try {
          if (!event.data.startsWith('{')) return;
          const data = JSON.parse(event.data);
          console.log('[WEBSOCKET RECEIVED]', data);
  
          if (data.type === 'new_message') {
            if (String(data.chatroom_id) !== String(roomId)) return;
            setMessages(prev => {
              const exists = prev.some(m => m.id === data.id);
              return exists ? prev : [...prev, data];
            });
          }
  
          if (data.type === 'sentiment_update') {
            setMessages(prev =>
              prev.map(msg =>
                msg.id === data.message_id ? { ...msg, sentiment: data.sentiment } : msg
              )
            );
          }
        } catch (err) {
          console.error('[WEBSOCKET ERROR] Failed to parse message:', err);
        }
      };
  
      socket.onerror = (err) => console.error('[WEBSOCKET ERROR]', err);
      socket.onclose = (event) => {
        console.warn('[WEBSOCKET] Disconnected:', event.reason || event);
        if (event.code === 1006 || event.reason?.includes('token')) {
          localStorage.clear();
          navigate('/login');
        }
      };
    };
  
    const init = async () => {
      try {
        const validToken = await getValidToken(); // ensure valid or refreshed token
        setToken(validToken);
        await fetchChatroom();
        await fetchSavedMessages();
        await initializeSocket(validToken);
      } catch (err) {
        console.error('[INIT ERROR]', err);
        localStorage.clear();
        navigate('/login');
      }
    };
  
    init();
  
    return () => socketRef.current?.close();
  }, [authChecked, roomId]);
  
  useEffect(() => {
    const hasPending = messages.some(
      msg => msg.user_id === currentUserId && msg.sentiment === null
    );
    if (!hasPending) return;

    const timer = setTimeout(() => {
      setMessages(prev =>
        prev.map(msg =>
          msg.sentiment === null && msg.user_id === currentUserId
            ? { ...msg, sentiment: 'not calculated' }
            : msg
        )
      );
    }, 10000);

    return () => clearTimeout(timer);
  }, [messages, currentUserId]);



  useEffect(() => {
    if (messageListRef.current) {
      const atBottom = messageListRef.current.scrollHeight === messageListRef.current.scrollTop + messageListRef.current.clientHeight;
      if (atBottom) messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);
  
  
  
  const sendMessage = async (content) => {
    if (!roomId || !content.trim()) return;
  
    let liveToken;
    try {
      liveToken = await getValidToken(navigate); // auto-refresh if expired
    } 
    catch (err) {
      console.error('[SEND MESSAGE] Token check failed:', err.message);
  
      // UX: Inform user
      setFlashMessage('Your session has expired. Please log in again.');

      // Delay logout to allow flash message to be seen
      setTimeout(() => {
        setFlashMessage('');
        socketRef.current?.close();
        localStorage.clear();
        navigate('/login');
      }, 2000); // Wait 2 seconds before redirect
    
      return;
    }
  
    if (socketRef.current?.readyState !== WebSocket.OPEN) {
      console.error('[SEND MESSAGE] WebSocket not open');
      alert('Unable to send message. Connection is not active.');
      return;
    }
  
    const payload = {
      content: content.trim(),
      analyze_sentiment: true
    };
  
    socketRef.current.send(JSON.stringify(payload));
    setInputSentiment(null);
  };
  
  
  const checkSentiment = async (text) => {
    if (!text.trim()) {
      setInputSentiment(null); // clear sentiment when text is empty
      return;
    }

    try {
      const validToken = await getValidToken(); // ensure fresh token
      const res = await fetch('http://54.206.156.195:8000/api/messages/analyze', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${validToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ content: text.trim() })
      });
      const data = await res.json();
      setInputSentiment(data.sentiment || 'unknown');
    } catch (err) {
      console.error('Sentiment check failed:', err);
      setInputSentiment('error');
    }
  };
  

  if (!authChecked) {
    return <div style={{ padding: '4rem', textAlign: 'center' }}>Checking login...</div>;
  }

  return (
    <>
      <FlashMessage message={flashMessage} onClose={() => setFlashMessage('')} />
  
      <div
        style={{
          position: 'fixed', //locks it to viewport
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          minHeight: '100vh',
          overflow: 'hidden',
          padding: '1rem',
          paddingTop: '5rem',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
        }}
      >

  
        {/* Chatroom Header */}
        <div
          className="chat-header"
          style={{
            position: 'sticky',
            top: '15px',
            zIndex: 10,
            padding: '0.8rem 1rem',
            backgroundColor: '#f9fafb',
            borderRadius: '0.75rem',
            border: '1px solid #e2e8f0',
            marginBottom: '1rem',
            fontSize: '1.25rem',
            fontWeight: 600,
            color: '#1a202c',
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            fontFamily: `'Segoe UI', 'Poppins', 'Arial', sans-serif'`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          {/* Invisible spacer for centering */}
          <div style={{ width: '100px' }} />

          {/* Centered title */}
          <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
            Chatroom: {roomName || roomId}
          </div>

          {/* Summary button aligned right */}
          <button
            className="chat-summary-btn"
            onClick={() => navigate('/summary')}
            style={{
              padding: '0.4rem 0.8rem',
              fontSize: '0.875rem',
              fontWeight: 600,
              borderRadius: '6px',
              border: '1px solid #6366f1',
              backgroundColor: 'transparent',
              color: '#6366f1',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#6366f1';
              e.target.style.color = 'white';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#6366f1';
            }}
          >
            Summary
          </button>
        </div>


  
        {/* Messages */}
        <div
          ref={messageListRef}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1rem 0.5rem',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <MessageList messages={messages} currentUserId={currentUserId} />
          <div ref={messagesEndRef} />
        </div>
  
        {/* Message Input */}
        <div
          className="message-input"
          style={{
            backgroundColor: '#f3f4f6',
            padding: `${inputSentiment ? '0.5rem' : '0.5rem'} 1rem 1rem 1rem`, // Reduced top padding when sentiment is shown
            borderRadius: '1rem',
            marginTop: '0.1rem',
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          <MessageInput
            onSend={sendMessage}
            onCheckSentiment={checkSentiment}
            sentimentResult={inputSentiment}
            setFlashMessage={setFlashMessage}
          />
        </div>
        {/* Padding after text input field */}        
        <div style={{ height: '1rem'}}/>
  
        <style>
          {`
            @media (max-width: 600px) {
              .message-input,
              .chat-header {
                font-size: 1rem;
                padding: 0.5rem;
              }
            }
  
            div::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>
      </div>
    </>
  );
  
};

export default ChatroomPage;
