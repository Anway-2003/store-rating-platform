import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false); 

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', formData);
      const { token, user } = response.data;
      login(token, user);

      if (user.role === 'SYSTEM_ADMIN') navigate('/admin-dashboard');
      else if (user.role === 'STORE_OWNER') navigate('/owner-dashboard');
      else navigate('/user-dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f7f6', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: '"Inter", sans-serif' }}>
      
      <div style={{ display: 'flex', width: '100%', maxWidth: '900px', backgroundColor: 'white', borderRadius: '24px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        
        {/* LEFT SIDE */}
        <div style={{ flex: 1, backgroundColor: '#f0f4ff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px', display: window.innerWidth > 768 ? 'flex' : 'none' }}>
          <div style={{ fontSize: '120px', marginBottom: '20px' }}>🏪</div>
          <h3 style={{ color: '#1e3a8a', margin: 0 }}>Store Rating Platform</h3>
          <p style={{ color: '#64748b', textAlign: 'center', marginTop: '10px', fontSize: '14px' }}>Manage and track your ratings efficiently.</p>
        </div>

        {/* RIGHT SIDE */}
        <div style={{ flex: 1, padding: '50px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
            <div style={{ width: '50px', height: '50px', backgroundColor: '#2563eb', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', boxShadow: '0 4px 10px rgba(37, 99, 235, 0.2)' }}>
              ★
            </div>
          </div>
          
          <h2 style={{ textAlign: 'center', margin: '0 0 8px 0', color: '#111827', fontSize: '24px', fontWeight: '700' }}>Welcome Back!</h2>
          <p style={{ textAlign: 'center', margin: '0 0 35px 0', color: '#6b7280', fontSize: '14px' }}>Login to your account</p>
          
          {error && <div style={{ color: '#ef4444', backgroundColor: '#fef2f2', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', border: '1px solid #f87171' }}>{error}</div>}
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Email</label>
              <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required style={inputStyle} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPassword ? "text" : "password"} name="password" placeholder="Enter your password" value={formData.password} onChange={handleChange} required style={{...inputStyle, paddingRight: '40px'}} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', fontSize: '16px' }}>
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* 🔥 ITHAY LINK FIX KELI AAHE 🔥 */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b7280', cursor: 'pointer' }}>
                <input type="checkbox" style={{ cursor: 'pointer' }} /> Remember me
              </label>
              <Link to="/forgot-password" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>Forgot Password?</Link>
            </div>

            <button type="submit" style={{ backgroundColor: '#2563eb', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontWeight: '600', fontSize: '15px', cursor: 'pointer', marginTop: '10px', transition: 'background 0.2s' }}>
              Login
            </button>
          </form>
          
          <p style={{ marginTop: '30px', fontSize: '14px', color: '#6b7280', textAlign: 'center' }}>
            Don't have an account? <Link to="/register" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>Sign up</Link>
          </p>

        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  borderRadius: '8px',
  border: '1px solid #d1d5db',
  fontSize: '14px',
  boxSizing: 'border-box',
  outline: 'none',
  transition: 'border-color 0.2s',
  backgroundColor: '#f9fafb'
};

export default Login;