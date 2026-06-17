import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const StoreOwnerDashboard = () => {
  const { token, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  
  // Data State
  const [storeData, setStoreData] = useState(null);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Password State
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passMsg, setPassMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    // 🔥 FIX 1: Early return if token or user is missing (prevents crash on logout)
    if (!token || !user || user.role !== 'STORE_OWNER') {
      navigate('/login');
      return;
    }
    fetchDashboardData();
    // eslint-disable-next-line
  }, [token, activeTab]);

  const fetchDashboardData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/stores/owner/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStoreData(res.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("No store has been assigned to your account yet. Please contact the System Administrator.");
      } else {
        setError("Error fetching dashboard data.");
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setPassMsg({ type: '', text: '' });

    if (passwords.newPassword !== passwords.confirmPassword) {
      return setPassMsg({ type: 'error', text: 'New passwords do not match!' });
    }

    try {
      const res = await axios.put('http://localhost:5000/api/auth/update-password', 
        { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPassMsg({ type: 'success', text: res.data.message });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPassMsg({ type: 'error', text: err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Error updating password.' });
    }
  };

  // 🔥 FIX 2: Stop rendering completely if user data is missing (happens during logout)
  if (!user) return null;

  // --- Safe Math Calculations ---
  const ratingsList = storeData?.ratings || [];
  const totalRatings = ratingsList.length;
  const avgRating = totalRatings > 0 
    ? (ratingsList.reduce((acc, curr) => acc + curr.rating, 0) / totalRatings).toFixed(1)
    : '0.0';

  const getUniqueUsersCount = () => {
    const userIds = ratingsList.map(r => r.userId);
    return new Set(userIds).size;
  };

  const filteredRatings = ratingsList.filter(r => 
    r.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.user?.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderStars = (rating) => {
    return (
      <span style={{ color: '#f59e0b', fontSize: '16px', letterSpacing: '2px' }}>
        {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
      </span>
    );
  };

  // ================= RENDER FUNCTIONS =================

  const renderDashboard = () => (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        <StatCard title="Average Rating" value={avgRating} isRating={true} />
        <StatCard title="Total Ratings" value={totalRatings} />
        <StatCard title="Total Users Rated" value={getUniqueUsersCount()} />
      </div>

      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ margin: 0, fontSize: '18px' }}>Recent Ratings</h3>
        </div>
        
        <table style={tableStyle}>
          <thead>
            <tr><th style={thStyle}>User Name</th><th style={thStyle}>Rating</th><th style={thStyle}>Rated On</th></tr>
          </thead>
          <tbody>
            {ratingsList.length === 0 ? <tr><td colSpan="3" style={tdStyle}>No ratings yet.</td></tr> : null}
            {ratingsList.slice(0, 5).map((r, index) => {
              const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : new Date().toLocaleDateString();
              return (
                <tr key={index}>
                  <td style={tdStyle}><strong>{r.user?.name || `User`}</strong></td>
                  <td style={tdStyle}>{renderStars(r.rating)} <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>{r.rating}</span></td>
                  <td style={tdStyle}>{dateStr}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {ratingsList.length > 0 && (
          <div style={{ textAlign: 'right', marginTop: '15px' }}>
            <span onClick={() => setActiveTab('ratings')} style={{ color: '#2563eb', cursor: 'pointer', fontWeight: '600', fontSize: '14px' }}>View All</span>
          </div>
        )}
      </div>
    </div>
  );

  const renderRatings = () => (
    <div style={cardStyle}>
      <h2 style={{ margin: '0 0 20px 0', fontSize: '20px' }}>All Ratings Received</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <input type="text" placeholder="🔍 Search by user name or email..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ ...inputStyle, width: '300px' }} />
      </div>

      <table style={tableStyle}>
        <thead>
          <tr><th style={thStyle}>User Name</th><th style={thStyle}>Email</th><th style={thStyle}>Rating</th><th style={thStyle}>Rated On</th></tr>
        </thead>
        <tbody>
          {filteredRatings.length === 0 ? <tr><td colSpan="4" style={tdStyle}>No ratings found.</td></tr> : null}
          {filteredRatings.map((r, index) => {
            const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : new Date().toLocaleDateString();
            return (
              <tr key={index}>
                <td style={tdStyle}><strong>{r.user?.name || `User`}</strong></td>
                <td style={tdStyle}>{r.user?.email || `N/A`}</td>
                <td style={tdStyle}>{renderStars(r.rating)} <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>{r.rating}</span></td>
                <td style={tdStyle}>{dateStr}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const renderChangePassword = () => (
    <div style={{ ...cardStyle, maxWidth: '500px' }}>
      <h2 style={{ margin: '0 0 5px 0', fontSize: '20px' }}>Change Password</h2>
      <p style={{ margin: '0 0 20px 0', color: '#64748b', fontSize: '13px' }}>Update your password</p>
      
      {passMsg.text && (
        <div style={{ padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', backgroundColor: passMsg.type === 'success' ? '#dcfce7' : '#fef2f2', color: passMsg.type === 'success' ? '#166534' : '#ef4444' }}>
          {passMsg.text}
        </div>
      )}

      <form onSubmit={handlePasswordUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div><label style={labelStyle}>Current Password</label><input type="password" required value={passwords.currentPassword} onChange={e => setPasswords({...passwords, currentPassword: e.target.value})} style={inputStyle} placeholder="Enter current password" /></div>
        <div><label style={labelStyle}>New Password</label><input type="password" required value={passwords.newPassword} onChange={e => setPasswords({...passwords, newPassword: e.target.value})} style={inputStyle} placeholder="Enter new password" /></div>
        <div><label style={labelStyle}>Confirm Password</label><input type="password" required value={passwords.confirmPassword} onChange={e => setPasswords({...passwords, confirmPassword: e.target.value})} style={inputStyle} placeholder="Confirm new password" /></div>
        
        <button type="submit" style={{ ...btnPrimary, marginTop: '10px' }}>Update Password</button>
      </form>
    </div>
  );

  // 🔥 NEW: Profile Render Function (Orange Theme) 🔥
  const renderProfile = () => (
    <div style={{ ...cardStyle, maxWidth: '600px' }}>
      <h2 style={{ margin: '0 0 20px 0', fontSize: '20px' }}>Store Owner Profile</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#f97316', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold' }}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{user?.name}</h3>
          <p style={{ margin: 0, color: '#64748b' }}>Store Owner</p>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={{ padding: '15px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
          <p style={{ margin: '0 0 5px 0', fontSize: '13px', color: '#64748b', fontWeight: '600' }}>Email Address</p>
          <p style={{ margin: 0, fontSize: '15px', color: '#0f172a' }}>{user?.email}</p>
        </div>
        <div style={{ padding: '15px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
          <p style={{ margin: '0 0 5px 0', fontSize: '13px', color: '#64748b', fontWeight: '600' }}>Physical Address</p>
          <p style={{ margin: 0, fontSize: '15px', color: '#0f172a' }}>{user?.address || 'Not provided'}</p>
        </div>
        {storeData && (
          <div style={{ padding: '15px', backgroundColor: '#fff7ed', borderRadius: '8px', border: '1px solid #fed7aa' }}>
            <p style={{ margin: '0 0 5px 0', fontSize: '13px', color: '#c2410c', fontWeight: '600' }}>Assigned Store Name</p>
            <p style={{ margin: 0, fontSize: '15px', color: '#9a3412', fontWeight: 'bold' }}>{storeData.name}</p>
          </div>
        )}
      </div>
    </div>
  );

  // --- Main Layout Render ---
  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f8fafc', fontFamily: '"Inter", sans-serif' }}>
      
      {/* ================= SIDEBAR ================= */}
      <div style={{ width: '250px', backgroundColor: '#0f172a', color: 'white', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid #1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* ORANGE ACCENT LOGO */}
          <div style={{ background: '#f97316', padding: '6px', borderRadius: '8px' }}>🏪</div>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>Store Rating</h2>
        </div>
        
        <nav style={{ padding: '20px 12px', display: 'flex', flexDirection: 'column', gap: '5px', flex: 1 }}>
          <SidebarBtn active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon="📊" text="Dashboard" />
          <SidebarBtn active={activeTab === 'ratings'} onClick={() => setActiveTab('ratings')} icon="⭐" text="Ratings" />
          <SidebarBtn active={activeTab === 'password'} onClick={() => setActiveTab('password')} icon="🔒" text="Change Password" />
          <SidebarBtn active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon="👤" text="Profile" />
        </nav>
        
        <div style={{ padding: '20px 12px', borderTop: '1px solid #1e293b' }}>
          <button onClick={handleLogout} style={{ ...sidebarBtnStyle, color: '#f87171' }}>🚪 Logout</button>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* 🔥 UPDATED TOP HEADER (No hamburger menu, static username) 🔥 */}
        <header style={{ height: '70px', backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            
            {/* Bell Icon with Notification Popup */}
            <div style={{ position: 'relative' }}>
              <span onClick={() => setIsNotifOpen(!isNotifOpen)} style={{ fontSize: '20px', cursor: 'pointer' }}>🔔</span>
              {isNotifOpen && (
                <div style={{ position: 'absolute', right: 0, top: '40px', width: '250px', backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '15px', zIndex: 10 }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>Notifications</h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>No new notifications at this time.</p>
                </div>
              )}
            </div>

            {/* Static Profile Display */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#f97316', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white' }}>
                {user?.name?.charAt(0).toUpperCase() || 'S'}
              </div>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', userSelect: 'none' }}>
                {user?.name?.split(' ')[0] || 'User'}
              </span>
            </div>

          </div>
        </header>

        {/* PAGE CONTENT */}
        <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }} onClick={() => setIsNotifOpen(false)}>
          {error ? (
            <div style={{ textAlign: 'center', marginTop: '50px', color: '#ef4444', backgroundColor: '#fef2f2', padding: '20px', borderRadius: '8px', border: '1px solid #f87171' }}>
              <h3>Error</h3>
              <p>{error}</p>
            </div>
          ) : storeData ? (
            <>
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'ratings' && renderRatings()}
              {activeTab === 'password' && renderChangePassword()}
              {activeTab === 'profile' && renderProfile()}
            </>
          ) : (
            <div style={{ textAlign: 'center', marginTop: '50px', color: '#64748b' }}>
              <h2>Loading Dashboard...</h2>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

// ================= REUSABLE STYLES & COMPONENTS =================

const SidebarBtn = ({ active, onClick, icon, text }) => (
  <button onClick={onClick} style={{ 
    ...sidebarBtnStyle, 
    backgroundColor: active ? '#f97316' : 'transparent', 
    color: active ? 'white' : '#94a3b8' 
  }}>
    <span style={{ width: '20px', textAlign: 'center' }}>{icon}</span> {text}
  </button>
);

const StatCard = ({ title, value, isRating }) => (
  <div style={{ ...cardStyle, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <p style={{ margin: '0 0 12px 0', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>{title}</p>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <h2 style={{ margin: 0, color: '#0f172a', fontSize: '32px', fontWeight: '700' }}>{value}</h2>
      {isRating && <span style={{ color: '#f59e0b', fontSize: '20px', letterSpacing: '2px' }}>{'★'.repeat(Math.round(value))}{'☆'.repeat(5 - Math.round(value))}</span>}
    </div>
  </div>
);

const cardStyle = { backgroundColor: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' };
const sidebarBtnStyle = { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', textAlign: 'left', transition: '0.2s' };
const inputStyle = { width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' };
const labelStyle = { display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' };
const btnPrimary = { backgroundColor: '#2563eb', color: 'white', padding: '12px 20px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', fontSize: '14px' };
const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const thStyle = { padding: '14px', borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#64748b', fontSize: '13px', fontWeight: '600', backgroundColor: '#f8fafc' };
const tdStyle = { padding: '16px 14px', borderBottom: '1px solid #e2e8f0', color: '#0f172a', fontSize: '14px' };

export default StoreOwnerDashboard;