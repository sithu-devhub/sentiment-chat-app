// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972


// Mock Navigate
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));


import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import ChatroomPage from '../pages/ChatroomPage';
import App from '../App';
import Home from '../pages/Home';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { act } from 'react';


// Mock unsupported browser methods
window.HTMLElement.prototype.scrollIntoView = jest.fn();

// Selectively silence specific React Router warnings while preserving other console.warn messages
const originalWarn = console.warn;
jest.spyOn(console, 'warn').mockImplementation((msg) => {
  if (
    msg.includes('React Router will begin wrapping') ||
    msg.includes('Relative route resolution within Splat routes')
  ) {
    return;
  }
  originalWarn(msg); // use original, not mocked one
});



// Mock network and token functions
// authorizedFetch mock
jest.mock('../utils/authorizedFetch', () => ({
  authorizedFetch: jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve([{ id: 1, name: 'Test Chatroom' }]),
    })
  ),
  getValidToken: jest.fn(() => 'valid-token'),
}));



// Mock global fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    status: 200,
    json: () => Promise.resolve([{ id: 1, name: 'Test Chatroom' }]),
  })
);

jest.mock('jwt-decode', () => ({
  jwtDecode: jest.fn(() => ({ user_id: 1 })),
}));

Object.defineProperty(window, 'WebSocket', {
  writable: true,
  value: jest.fn().mockImplementation(() => ({
    send: jest.fn(),
    close: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    readyState: 1,
    onopen: null,
    onmessage: null,
    onerror: null,
    onclose: null,
  })),
});

beforeEach(() => {
  localStorage.setItem('token', 'fake-token');
  localStorage.setItem('userId', '1');
});

afterEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});



// Redirect to http://localhost:3000/frontend/home
test('shows Home page on /frontend/home', () => {
  // Simulate current URL to match App's basename
  window.history.pushState({}, 'Home page', '/frontend/home');

  render(<App />);

  expect(screen.getByText(/Welcome to Sentiment Chat/i)).toBeInTheDocument();
});


// Start Chatting button click + Logged in >>  Navigate to chatroom
test('clicking "Start Chatting" navigates to first chatroom if logged in', async () => {
  localStorage.setItem('token', 'valid-token');

  render(
    <MemoryRouter initialEntries={['/frontend/home']} basename="/frontend">
      <Routes>
        <Route path="/home" element={<Home />} />
      </Routes>
    </MemoryRouter>
  );

  fireEvent.click(screen.getByText(/Start Chatting/i));

  await waitFor(() => {
    expect(mockNavigate).toHaveBeenCalledWith('/chat/1');
  });
});


// Start Chatting button click + Without Logged in >>  Navigate to Login
test('clicking "Start Chatting" redirects to login if token is missing', async () => {
  localStorage.removeItem('token');

  render(
    <MemoryRouter initialEntries={['/frontend/home']} basename="/frontend">
      <Routes>
        <Route path="/home" element={<Home />} />
      </Routes>
    </MemoryRouter>
  );

  fireEvent.click(screen.getByText(/Start Chatting/i));

  await waitFor(() => {
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });
});


// Click on Start Chatting button while the token is expired
test('clicking "Start Chatting" with expired token redirects to login after flash message', async () => {
  jest.useFakeTimers();

  // Mock a 401 Unauthorized fetch
  global.fetch = jest.fn(() =>
    Promise.resolve({
      status: 401,
      json: () => Promise.resolve({}),
    })
  );

  // Set expired token
  localStorage.setItem('token', 'expired-token');

  render(
    <MemoryRouter initialEntries={['/frontend/home']} basename="/frontend">
      <Routes>
        <Route path="/home" element={<Home />} />
      </Routes>
    </MemoryRouter>
  );

  fireEvent.click(screen.getByText(/Start Chatting/i));

  // Flash message should appear
  await screen.findByText(/session has expired/i);

  // Advance timers (simulate 2s delay)
  await act(async () => {
    jest.advanceTimersByTime(2000);
  });

  // Assert redirect
  expect(mockNavigate).toHaveBeenCalledWith('/login');

  jest.useRealTimers();
});

