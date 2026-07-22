import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard'; // 🌟 కొత్త డాష్‌బోర్డ్ ఇంపోర్ట్
// పాతది: import './Home.css';
import '../styles/Home.css'; // ఇలా మార్చాలి

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* 🌟 పాత దాన్ని తీసేసి కొత్త Dashboard కాంపోనెంట్‌ని ఇక్కడ లింక్ చేశాం */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;