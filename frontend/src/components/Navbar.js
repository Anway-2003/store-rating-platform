import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', backgroundColor: '#343a40', color: 'white', alignItems: 'center' }}>
      <h2 style={{ margin: 0 }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>RatingApp</Link>
      </h2>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        {!token ? (
          <>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
          </>
        ) : (
          <>
            <span style={{ color: '#aaa' }}>Hello, {user?.name}</span>
            
            {/* Smart Links Based on Role */}
            {user?.role === 'SYSTEM_ADMIN' && <Link to="/admin-dashboard" style={linkStyle}>Admin Dashboard</Link>}
            {user?.role === 'STORE_OWNER' && <Link to="/owner-dashboard" style={linkStyle}>Owner Dashboard</Link>}
            {user?.role === 'NORMAL_USER' && <Link to="/user-dashboard" style={linkStyle}>Store Directory</Link>}
            
            <button onClick={handleLogout} style={{ padding: '6px 12px', backgroundColor: '#DC3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

const linkStyle = { color: '#17a2b8', textDecoration: 'none', fontWeight: 'bold' };

export default Navbar;