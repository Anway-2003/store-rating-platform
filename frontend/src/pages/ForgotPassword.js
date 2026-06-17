import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Backend la request pathavto
      const response = await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
      setMessage({ type: 'success', text: response.data.message });
      setEmail('');
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Something went wrong.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f7f6', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: '"Inter", sans-serif' }}>
      
      <div style={{ width: '100%', maxWidth: '400px', backgroundColor: 'white', borderRadius: '24px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', padding: '40px 30px', textAlign: 'center' }}>
        
        {/* Green Lock Icon from Image */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <div style={{ width: '60px', height: '60px', backgroundColor: '#22c55e', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', boxShadow: '0 4px 10px rgba(34, 197, 94, 0.2)' }}>
            🔒
          </div>
        </div>
        
        <h2 style={{ margin: '0 0 8px 0', color: '#111827', fontSize: '24px', fontWeight: '700' }}>Reset Password</h2>
        <p style={{ margin: '0 0 30px 0', color: '#6b7280', fontSize: '14px' }}>Enter your email to receive reset link</p>
        
        {/* Success or Error Message */}
        {message.text && (
          <div style={{ 
            padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px',
            backgroundColor: message.type === 'success' ? '#dcfce7' : '#fef2f2',
            color: message.type === 'success' ? '#166534' : '#ef4444',
            border: `1px solid ${message.type === 'success' ? '#bbf7d0' : '#f87171'}`
          }}>
            {message.text}
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px', boxSizing: 'border-box', outline: 'none', backgroundColor: '#f9fafb' }} 
            />
          </div>

          <button type="submit" disabled={loading} style={{ backgroundColor: '#2563eb', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontWeight: '600', fontSize: '15px', cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.2s' }}>
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
        
        <p style={{ marginTop: '25px', fontSize: '14px' }}>
          <Link to="/login" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>Back to Login</Link>
        </p>

      </div>
    </div>
  );
};

export default ForgotPassword;