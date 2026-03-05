// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ChatroomPage from './pages/ChatroomPage';
import Home from './pages/Home';
import Navbar from './pages/Navbar';
import UserSentimentSummary from './pages/UserSentimentSummary';


<Routes>
  ...
  <Route path="/summary" element={<UserSentimentSummary />} />
</Routes>


function App() {
  return (
    <Router basename="/frontend">
      <Navbar />
      <Routes>
        {/* Redirect from /frontend to /frontend/home */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat/:roomId" element={<ChatroomPage />} />
        <Route path="/summary" element={<UserSentimentSummary />} />
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
