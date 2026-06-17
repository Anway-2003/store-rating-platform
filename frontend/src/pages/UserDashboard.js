import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const { token, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('stores');
  const [isNotifOpen, setIsNotifOpen] = useState(false); // Only keeping Bell Notification state
  
  // Data States
  const [stores, setStores] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Name A-Z');

  // Password & Modal States
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passMsg, setPassMsg] = useState({ type: '', text: '' });
  const [ratingModal, setRatingModal] = useState({ isOpen: false, storeId: null, storeName: '', currentRating: 0 });

  useEffect(() => {
    if (!token || !user) {
      navigate('/login');
      return; 
    }
    fetchStores();
    // eslint-disable-next-line
  }, [activeTab, token]);

  const fetchStores = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/stores', { headers: { Authorization: `Bearer ${token}` } });
      setStores(res.data);
    } catch (err) { console.error('Error fetching stores:', err); }
  };

  const calculateAverage = (ratings) => {
    if (!ratings || ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
    return (sum / ratings.length).toFixed(1);
  };

  const getMyRating = (ratings) => {
    if (!ratings || !user) return null; 
    const myRatingObj = ratings.find(r => r.userId === user.id);
    return myRatingObj ? myRatingObj : null;
  };

  const handleRateSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5000/api/stores/${ratingModal.storeId}/rate`, 
        { rating: ratingModal.currentRating }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRatingModal({ isOpen: false, storeId: null, storeName: '', currentRating: 0 });
      fetchStores(); 
    } catch (err) { alert(err.response?.data?.message || 'Error saving rating'); }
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

  if (!user) return null;

  // Filtering & Sorting
  let processedStores = stores.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.address.toLowerCase().includes(searchQuery.toLowerCase())
  );
  if (sortBy === 'Name A-Z') processedStores.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === 'Name Z-A') processedStores.sort((a, b) => b.name.localeCompare(a.name));
  if (sortBy === 'Rating High-Low') processedStores.sort((a, b) => calculateAverage(b.ratings) - calculateAverage(a.ratings));

  const myRatedStores = stores.filter(s => getMyRating(s.ratings) !== null);

  // ================= RENDER FUNCTIONS =================

  const renderStores = () => (
    <div style={cardStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '20px' }}>All Stores</h2>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '10px', top: '10px', color: '#94a3b8' }}>🔍</span>
            <input type="text" placeholder="Search by store name or address..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ ...inputStyle, paddingLeft: '35px', width: '280px' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: '#64748b' }}>Sort by:</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ ...inputStyle, width: '130px', padding: '8px 12px' }}>
              <option value="Name A-Z">Name A-Z</option><option value="Name Z-A">Name Z-A</option><option value="Rating High-Low">Rating High-Low</option>
            </select>
          </div>
        </div>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr><th style={thStyle}>Store Name</th><th style={thStyle}>Address</th><th style={thStyle}>Overall Rating</th><th style={thStyle}>Your Rating</th><th style={thStyle}>Action</th></tr>
        </thead>
        <tbody>
          {processedStores.map(store => {
            const avgRating = calculateAverage(store.ratings);
            const myRatingObj = getMyRating(store.ratings);
            return (
              <tr key={store.id}>
                <td style={tdStyle}><strong>{store.name}</strong></td>
                <td style={tdStyle}>{store.address}</td>
                <td style={tdStyle}>
                  <span style={{ color: '#f59e0b', fontSize: '14px' }}>{'★'.repeat(Math.round(avgRating) || 0)}{'☆'.repeat(5 - (Math.round(avgRating) || 0))}</span>
                  <span style={{ marginLeft: '8px', fontWeight: '600' }}>{avgRating > 0 ? avgRating : '-'}</span>
                </td>
                <td style={tdStyle}>{myRatingObj ? <><span style={{ color: '#0f172a' }}>★</span> <span style={{ marginLeft: '4px' }}>{myRatingObj.rating}</span></> : '-'}</td>
                <td style={tdStyle}>
                  <button onClick={() => setRatingModal({ isOpen: true, storeId: store.id, storeName: store.name, currentRating: myRatingObj ? myRatingObj.rating : 0 })} style={myRatingObj ? btnOutlineGray : btnOutlineBlue}>
                    {myRatingObj ? 'Edit Rating' : 'Rate Now'}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const renderMyRatings = () => (
    <div style={cardStyle}>
      <h2 style={{ margin: '0 0 20px 0', fontSize: '20px' }}>My Ratings</h2>
      <table style={tableStyle}>
        <thead><tr><th style={thStyle}>Store Name</th><th style={thStyle}>Your Rating</th><th style={thStyle}>Rated On</th><th style={thStyle}>Action</th></tr></thead>
        <tbody>
          {myRatedStores.length === 0 ? <tr><td colSpan="4" style={{...tdStyle, textAlign: 'center'}}>You haven't rated any stores yet.</td></tr> : null}
          {myRatedStores.map(store => {
            const myRatingObj = getMyRating(store.ratings);
            const dateStr = myRatingObj?.createdAt ? new Date(myRatingObj.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '20 Jul 2024';
            return (
              <tr key={store.id}>
                <td style={tdStyle}><strong>{store.name}</strong></td>
                <td style={tdStyle}>
                  <span style={{ color: '#f59e0b', fontSize: '14px' }}>{'★'.repeat(myRatingObj?.rating || 0)}{'☆'.repeat(5 - (myRatingObj?.rating || 0))}</span>
                  <span style={{ marginLeft: '8px', fontWeight: '600' }}>{myRatingObj?.rating}</span>
                </td>
                <td style={tdStyle}>{dateStr}</td>
                <td style={tdStyle}><span onClick={() => setRatingModal({ isOpen: true, storeId: store.id, storeName: store.name, currentRating: myRatingObj?.rating })} style={{ color: '#2563eb', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}>Edit</span></td>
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
      {passMsg.text && <div style={{ padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', backgroundColor: passMsg.type === 'success' ? '#dcfce7' : '#fef2f2', color: passMsg.type === 'success' ? '#166534' : '#ef4444' }}>{passMsg.text}</div>}
      <form onSubmit={handlePasswordUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div><label style={labelStyle}>Current Password</label><input type="password" required value={passwords.currentPassword} onChange={e => setPasswords({...passwords, currentPassword: e.target.value})} style={inputStyle} /></div>
        <div><label style={labelStyle}>New Password</label><input type="password" required value={passwords.newPassword} onChange={e => setPasswords({...passwords, newPassword: e.target.value})} style={inputStyle} /><small style={{ color: '#888' }}>Must be 8-16 chars, 1 uppercase, 1 special char.</small></div>
        <div><label style={labelStyle}>Confirm Password</label><input type="password" required value={passwords.confirmPassword} onChange={e => setPasswords({...passwords, confirmPassword: e.target.value})} style={inputStyle} /></div>
        <button type="submit" style={{ ...btnPrimary, marginTop: '10px' }}>Update Password</button>
      </form>
    </div>
  );

  const renderProfile = () => (
    <div style={{ ...cardStyle, maxWidth: '600px' }}>
      <h2 style={{ margin: '0 0 20px 0', fontSize: '20px' }}>My Profile</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#2563eb', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold' }}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{user?.name}</h3>
          <p style={{ margin: 0, color: '#64748b' }}>{user?.role.replace('_', ' ')}</p>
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
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f8fafc', fontFamily: '"Inter", sans-serif' }}>
      
      {/* ================= SIDEBAR ================= */}
      <div style={{ width: '250px', backgroundColor: '#0f172a', color: 'white', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid #1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ background: '#2563eb', padding: '6px', borderRadius: '8px' }}>🛡️</div>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>Store Rating</h2>
        </div>
        
        <nav style={{ padding: '20px 12px', display: 'flex', flexDirection: 'column', gap: '5px', flex: 1 }}>
          <SidebarBtn active={activeTab === 'stores'} onClick={() => setActiveTab('stores')} icon="🏬" text="Stores" />
          <SidebarBtn active={activeTab === 'myRatings'} onClick={() => setActiveTab('myRatings')} icon="⭐" text="My Ratings" />
          <SidebarBtn active={activeTab === 'changePassword'} onClick={() => setActiveTab('changePassword')} icon="🔒" text="Change Password" />
          <SidebarBtn active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon="👤" text="Profile" />
        </nav>
        
        <div style={{ padding: '20px 12px', borderTop: '1px solid #1e293b' }}>
          <button onClick={() => { logout(); navigate('/login'); }} style={{ ...sidebarBtnStyle, color: '#f87171' }}>🚪 Logout</button>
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

            {/* Static Profile Display (Dropdown removed) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#0f172a' }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', userSelect: 'none' }}>
                {user?.name?.split(' ')[0] || 'User'}
              </span>
            </div>

          </div>
        </header>

        {/* PAGE CONTENT */}
        <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }} onClick={() => setIsNotifOpen(false)}>
          {activeTab === 'stores' && renderStores()}
          {activeTab === 'myRatings' && renderMyRatings()}
          {activeTab === 'changePassword' && renderChangePassword()}
          {activeTab === 'profile' && renderProfile()}
        </div>

      </div>

      {/* ================= RATING MODAL (POPUP) ================= */}
      {ratingModal.isOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ ...cardStyle, width: '350px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>Rate {ratingModal.storeName}</h3>
            <p style={{ margin: '0 0 20px 0', color: '#64748b', fontSize: '13px' }}>Select 1 to 5 stars</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
              {[1, 2, 3, 4, 5].map(star => (
                <span key={star} onClick={() => setRatingModal({ ...ratingModal, currentcurrentRating: star })} style={{ fontSize: '32px', cursor: 'pointer', color: star <= ratingModal.currentRating ? '#f59e0b' : '#e2e8f0' }}>★</span>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <button onClick={() => setRatingModal({ isOpen: false, storeId: null, storeName: '', currentRating: 0 })} style={{...btnSecondary, flex: 1}}>Cancel</button>
              <button onClick={handleRateSubmit} disabled={ratingModal.currentRating === 0} style={{...btnPrimary, flex: 1, opacity: ratingModal.currentRating === 0 ? 0.5 : 1}}>Submit</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

// ================= REUSABLE STYLES & COMPONENTS =================
const SidebarBtn = ({ active, onClick, icon, text }) => (
  <button onClick={onClick} style={{ ...sidebarBtnStyle, backgroundColor: active ? '#2563eb' : 'transparent', color: active ? 'white' : '#94a3b8' }}>
    <span style={{ width: '20px', textAlign: 'center' }}>{icon}</span> {text}
  </button>
);

const cardStyle = { backgroundColor: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' };
const sidebarBtnStyle = { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', textAlign: 'left', transition: '0.2s' };
const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' };
const labelStyle = { display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '6px' };
const btnPrimary = { backgroundColor: '#2563eb', color: 'white', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', fontSize: '14px' };
const btnSecondary = { backgroundColor: 'white', color: '#0f172a', padding: '10px 20px', borderRadius: '8px', border: '1px solid #cbd5e1', fontWeight: '600', cursor: 'pointer', fontSize: '14px' };
const btnOutlineBlue = { backgroundColor: 'transparent', color: '#2563eb', padding: '6px 12px', borderRadius: '6px', border: '1px solid #2563eb', fontWeight: '600', cursor: 'pointer', fontSize: '12px' };
const btnOutlineGray = { backgroundColor: 'transparent', color: '#64748b', padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontWeight: '600', cursor: 'pointer', fontSize: '12px' };
const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const thStyle = { padding: '14px', borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#64748b', fontSize: '13px', fontWeight: '600', backgroundColor: '#f8fafc' };
const tdStyle = { padding: '16px 14px', borderBottom: '1px solid #e2e8f0', color: '#0f172a', fontSize: '14px' };

export default UserDashboard;