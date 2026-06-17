import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Pages
import Home from './pages/Home'; 
import Register from './pages/Register';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import StoreOwnerDashboard from './pages/StoreOwnerDashboard';
import ForgotPassword from './pages/ForgotPassword';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {}
            <Route path="/" element={<Home />} /> 
            
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} /> 
            <Route path="/register" element={<Register />} /> 
            <Route path="/forgot-password" element={<ForgotPassword />} />
            
            {/* Dashboard Routes (These handle their own Sidebars & Headers) */}
            <Route path="/user-dashboard" element={<UserDashboard />} /> 
            <Route path="/admin-dashboard" element={<AdminDashboard />} /> 
            <Route path="/owner-dashboard" element={<StoreOwnerDashboard />} /> 
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;