// src/tests/ChatroomPage.test.jsx

// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ChatroomPage from '../pages/ChatroomPage';
import userEvent from '@testing-library/user-event';

// Suppress known React Router warnings
const originalWarn = console.warn;
jest.spyOn(console, 'warn').mockImplementation((msg) => {
  if (
    msg.includes('React Router will begin wrapping') ||
    msg.includes('Relative route resolution')
  ) return;
  originalWarn(msg);
});

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = jest.fn();

// Correct jwt-decode mock
jest.mock('jwt-decode', () => ({
  jwtDecode: () => ({ user_id: 1 }),
}));

// Return array of messages instead of { name, messages }
global.fetch = jest.fn(() =>
  Promise.resolve({
    status: 200,
    json: () =>
      Promise.resolve([
        {
          id: 1,
          user_id: 1,
          chatroom_id: 1,
          user: { name: 'Alice' },
          text: 'Hello world',
          sentiment: 'positive',
        },
        {
          id: 2,
          user_id: 2,
          chatroom_id: 1,
          user: { name: 'Bob' },
          text: 'How are you?',
          sentiment: 'neutral',
        },
      ]),
  })
);

// Mock WebSocket with OPEN defined internally
let mockWebSocket;
const MOCK_OPEN = 1;

global.WebSocket = function () {
  mockWebSocket = {
    send: jest.fn(),
    close: jest.fn(),
    addEventListener: jest.fn((event, cb) => {
      if (event === 'message') mockWebSocket.onmessage = cb;
    }),
    removeEventListener: jest.fn(),
    readyState: MOCK_OPEN,
    onmessage: null,
  };
  return mockWebSocket;
};
global.WebSocket.OPEN = MOCK_OPEN;

beforeEach(() => {
  // Prevent JSDOM alert crash
  window.alert = jest.fn();

  localStorage.setItem('token', 'valid-token');
  localStorage.setItem('userId', '1');
});

afterEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});

test('shows typing input and buttons when user enters chatroom', async () => {
  render(
    <MemoryRouter initialEntries={['/chatroom/1']}>
      <Routes>
        <Route path="/chatroom/:roomId" element={<ChatroomPage />} />
      </Routes>
    </MemoryRouter>
  );

  expect(await screen.findByPlaceholderText(/type your message/i)).toBeInTheDocument();
  expect(screen.getByText(/send/i)).toBeInTheDocument();
  expect(screen.getByText(/check sentiment/i)).toBeInTheDocument();
});


