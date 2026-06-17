import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { token, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  
  // Data States
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0, avgRating: 4.2 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  // Form States
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'NORMAL_USER' });
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '', ownerId: '' });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  // Modal State
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    // 🔥 FIX 1: Early return if token or user is missing (prevents crash on logout)
    if (!token || !user || user.role !== 'SYSTEM_ADMIN') {
      navigate('/login');
      return;
    }
    fetchDashboardData();
    // eslint-disable-next-line
  }, [activeTab, token]);

  const fetchDashboardData = async () => {
    try {
      if (activeTab === 'dashboard') {
        const res = await axios.get('http://localhost:5000/api/admin/dashboard', { headers: { Authorization: `Bearer ${token}` } });
        setStats({ ...res.data, avgRating: 4.2 }); // Mocking avg rating for UI
      } else if (activeTab === 'users' || activeTab === 'addStore') {
        const res = await axios.get('http://localhost:5000/api/admin/users', { headers: { Authorization: `Bearer ${token}` } });
        setUsers(res.data);
      } else if (activeTab === 'stores') {
        const res = await axios.get('http://localhost:5000/api/stores', { headers: { Authorization: `Bearer ${token}` } });
        setStores(res.data);
      }
    } catch (err) { console.error('Error fetching data:', err); }
  };

  // Submit Handlers
  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/users', newUser, { headers: { Authorization: `Bearer ${token}` } });
      alert('User added successfully!');
      setNewUser({ name: '', email: '', password: '', address: '', role: 'NORMAL_USER' });
      setActiveTab('users');
    } catch (err) { alert(err.response?.data?.message || 'Error adding user'); }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/stores', newStore, { headers: { Authorization: `Bearer ${token}` } });
      alert('Store added successfully!');
      setNewStore({ name: '', email: '', address: '', ownerId: '' });
      setActiveTab('stores');
    } catch (err) { alert(err.response?.data?.message || 'Error adding store'); }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // 🔥 FIX 2: Stop rendering completely if user data is missing
  if (!user) return null;

  // Helper Functions
  const filteredUsers = users.filter(u => 
    (u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase())) &&
    (roleFilter === '' || u.role === roleFilter)
  );

  const filteredStores = stores.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ================= RENDER FUNCTIONS =================

  const renderDashboard = () => (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        <StatCard title="Total Users" value={stats.totalUsers} trend="+12.9%" icon="👥" iconColor="#8b5cf6" iconBg="#ede9fe" />
        <StatCard title="Total Stores" value={stats.totalStores} trend="+8.3%" icon="🏪" iconColor="#3b82f6" iconBg="#dbeafe" />
        <StatCard title="Total Ratings" value={stats.totalRatings} trend="+15.7%" icon="⭐" iconColor="#ef4444" iconBg="#fee2e2" />
        <StatCard title="Average Rating" value={stats.avgRating} trend="+0.2" icon="🌟" iconColor="#f59e0b" iconBg="#fef3c7" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '16px' }}>Ratings Overview</h3>
          <div style={{ position: 'relative', height: '250px', width: '100%', marginTop: '30px' }}>
            <svg viewBox="0 0 800 200" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
              <line x1="0" y1="0" x2="800" y2="0" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="50" x2="800" y2="50" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="100" x2="800" y2="100" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="150" x2="800" y2="150" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="200" x2="800" y2="200" stroke="#f1f5f9" strokeWidth="1" />
              <text x="-30" y="5" fill="#94a3b8" fontSize="12">3K</text>
              <text x="-30" y="55" fill="#94a3b8" fontSize="12">2.5K</text>
              <text x="-30" y="105" fill="#94a3b8" fontSize="12">1.5K</text>
              <text x="-30" y="155" fill="#94a3b8" fontSize="12">1K</text>
              <text x="-30" y="205" fill="#94a3b8" fontSize="12">500</text>
              <text x="50" y="230" fill="#94a3b8" fontSize="12">Jan</text>
              <text x="150" y="230" fill="#94a3b8" fontSize="12">Feb</text>
              <text x="250" y="230" fill="#94a3b8" fontSize="12">Mar</text>
              <text x="350" y="230" fill="#94a3b8" fontSize="12">Apr</text>
              <text x="450" y="230" fill="#94a3b8" fontSize="12">May</text>
              <text x="550" y="230" fill="#94a3b8" fontSize="12">Jun</text>
              <text x="650" y="230" fill="#94a3b8" fontSize="12">Jul</text>
              <defs>
                <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(37, 99, 235, 0.2)" />
                  <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
                </linearGradient>
              </defs>
              <path d="M 50 150 L 150 100 L 250 120 L 350 70 L 450 40 L 550 60 L 650 10 L 650 200 L 50 200 Z" fill="url(#blueGrad)" />
              <polyline points="50,150 150,100 250,120 350,70 450,40 550,60 650,10" fill="none" stroke="#2563eb" strokeWidth="3" />
              <circle cx="50" cy="150" r="4" fill="#2563eb" stroke="white" strokeWidth="2" />
              <circle cx="150" cy="100" r="4" fill="#2563eb" stroke="white" strokeWidth="2" />
              <circle cx="250" cy="120" r="4" fill="#2563eb" stroke="white" strokeWidth="2" />
              <circle cx="350" cy="70" r="4" fill="#2563eb" stroke="white" strokeWidth="2" />
              <circle cx="450" cy="40" r="4" fill="#2563eb" stroke="white" strokeWidth="2" />
              <circle cx="550" cy="60" r="4" fill="#2563eb" stroke="white" strokeWidth="2" />
              <circle cx="650" cy="10" r="4" fill="#2563eb" stroke="white" strokeWidth="2" />
            </svg>
          </div>
        </div>
        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '16px' }}>Recent Ratings</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <p style={{ fontSize: '13px', color: '#64748b' }}>John Doe rated Tech Mart ⭐⭐⭐⭐⭐</p>
            <p style={{ fontSize: '13px', color: '#64748b' }}>Jane Smith rated Fashion Hub ⭐⭐⭐⭐</p>
            <p style={{ fontSize: '13px', color: '#64748b' }}>Mike Johnson rated Book World ⭐⭐⭐⭐⭐</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div style={cardStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '20px' }}>Users</h2>
        <button onClick={() => setActiveTab('addUser')} style={btnPrimary}>+ Add User</button>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <input type="text" placeholder="🔍 Search by name, email..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ ...inputStyle, width: '300px' }} />
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} style={{ ...inputStyle, width: '200px' }}>
          <option value="">All Roles</option>
          <option value="NORMAL_USER">Normal User</option>
          <option value="STORE_OWNER">Store Owner</option>
          <option value="SYSTEM_ADMIN">System Admin</option>
        </select>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr><th style={thStyle}>Name</th><th style={thStyle}>Email</th><th style={thStyle}>Address</th><th style={thStyle}>Role</th><th style={thStyle}>Actions</th></tr>
        </thead>
        <tbody>
          {filteredUsers.map(u => (
            <tr key={u.id}>
              <td style={tdStyle}><strong>{u.name}</strong></td>
              <td style={tdStyle}>{u.email}</td>
              <td style={tdStyle}>{u.address}</td>
              <td style={tdStyle}>{u.role.replace('_', ' ')}</td>
              <td style={tdStyle}>
                <span style={actionIcon} onClick={() => setSelectedUser(u)}>👁️</span>
                <span style={actionIcon}>✏️</span>
                <span style={{ ...actionIcon, color: '#ef4444' }}>🗑️</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderAddUser = () => (
    <div style={{ ...cardStyle, maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ margin: '0 0 20px 0', fontSize: '20px' }}>Add New User</h2>
      <form onSubmit={handleAddUser} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div><label style={labelStyle}>Full Name</label><input type="text" required value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} style={inputStyle} placeholder="Enter full name" /></div>
        <div><label style={labelStyle}>Email</label><input type="email" required value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} style={inputStyle} placeholder="Enter email address" /></div>
        <div><label style={labelStyle}>Address</label><input type="text" required value={newUser.address} onChange={e => setNewUser({...newUser, address: e.target.value})} style={inputStyle} placeholder="Enter address" /></div>
        <div>
          <label style={labelStyle}>Role</label>
          <select required value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} style={inputStyle}>
            <option value="NORMAL_USER">Normal User</option>
            <option value="STORE_OWNER">Store Owner</option>
            <option value="SYSTEM_ADMIN">System Admin</option>
          </select>
        </div>
        <div><label style={labelStyle}>Password</label><input type="password" required value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} style={inputStyle} placeholder="Enter password" /></div>
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
          <button type="button" onClick={() => setActiveTab('users')} style={btnSecondary}>Cancel</button>
          <button type="submit" style={btnPrimary}>Add User</button>
        </div>
      </form>
    </div>
  );

  const renderStores = () => (
    <div style={cardStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '20px' }}>Stores</h2>
        <button onClick={() => setActiveTab('addStore')} style={btnPrimary}>+ Add Store</button>
      </div>
      <div style={{ marginBottom: '20px' }}>
        <input type="text" placeholder="🔍 Search by store name or address..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ ...inputStyle, width: '350px' }} />
      </div>
      <table style={tableStyle}>
        <thead>
          <tr><th style={thStyle}>Store Name</th><th style={thStyle}>Email</th><th style={thStyle}>Address</th><th style={thStyle}>Avg Rating</th><th style={thStyle}>Actions</th></tr>
        </thead>
        <tbody>
          {filteredStores.map(s => (
            <tr key={s.id}>
              <td style={tdStyle}><strong>{s.name}</strong></td>
              <td style={tdStyle}>{s.email}</td>
              <td style={tdStyle}>{s.address}</td>
              <td style={tdStyle}><span style={{ color: '#f59e0b', fontWeight: 'bold' }}>⭐ 4.5</span></td>
              <td style={tdStyle}>
                <span style={actionIcon}>👁️</span>
                <span style={actionIcon}>✏️</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderAddStore = () => (
    <div style={{ ...cardStyle, maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ margin: '0 0 20px 0', fontSize: '20px' }}>Add New Store</h2>
      <form onSubmit={handleAddStore} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div><label style={labelStyle}>Store Name</label><input type="text" required value={newStore.name} onChange={e => setNewStore({...newStore, name: e.target.value})} style={inputStyle} placeholder="Enter store name" /></div>
        <div><label style={labelStyle}>Email</label><input type="email" required value={newStore.email} onChange={e => setNewStore({...newStore, email: e.target.value})} style={inputStyle} placeholder="Enter store email" /></div>
        <div><label style={labelStyle}>Address</label><input type="text" required value={newStore.address} onChange={e => setNewStore({...newStore, address: e.target.value})} style={inputStyle} placeholder="Enter physical address" /></div>
        <div>
          <label style={labelStyle}>Assign Store Owner</label>
          <select required value={newStore.ownerId} onChange={e => setNewStore({...newStore, ownerId: e.target.value})} style={inputStyle}>
            <option value="" disabled>Select an owner...</option>
            {users.filter(u => u.role === 'STORE_OWNER').map(u => (
              <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
            ))}
          </select>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
          <button type="button" onClick={() => setActiveTab('stores')} style={btnSecondary}>Cancel</button>
          <button type="submit" style={btnPrimary}>Add Store</button>
        </div>
      </form>
    </div>
  );

  // 🔥 NEW: Profile Render Function for Admin 🔥
  const renderProfile = () => (
    <div style={{ ...cardStyle, maxWidth: '600px' }}>
      <h2 style={{ margin: '0 0 20px 0', fontSize: '20px' }}>Admin Profile</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#2563eb', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold' }}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{user?.name}</h3>
          <p style={{ margin: 0, color: '#64748b' }}>System Administrator</p>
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
          <SidebarBtn active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon="📊" text="Dashboard" />
          <SidebarBtn active={activeTab === 'users'} onClick={() => setActiveTab('users')} icon="👥" text="Users" />
          <SidebarBtn active={activeTab === 'stores'} onClick={() => setActiveTab('stores')} icon="🏪" text="Stores" />
          <SidebarBtn active={activeTab === 'addUser'} onClick={() => setActiveTab('addUser')} icon="👤+" text="Add User" />
          <SidebarBtn active={activeTab === 'addStore'} onClick={() => setActiveTab('addStore')} icon="🏬+" text="Add Store" />
          <SidebarBtn active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon="👤" text="Profile" />
        </nav>
        
        <div style={{ padding: '20px 12px', borderTop: '1px solid #1e293b' }}>
          <button onClick={handleLogout} style={{ ...sidebarBtnStyle, color: '#f87171' }}>🚪 Logout</button>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* 🔥 UPDATED TOP HEADER (No hamburger menu, fixed right alignment) 🔥 */}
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
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#0f172a' }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', userSelect: 'none' }}>
                {user?.name?.split(' ')[0] || 'Admin'}
              </span>
            </div>

          </div>
        </header>

        {/* PAGE CONTENT */}
        <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }} onClick={() => setIsNotifOpen(false)}>
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'users' && renderUsers()}
          {activeTab === 'addUser' && renderAddUser()}
          {activeTab === 'stores' && renderStores()}
          {activeTab === 'addStore' && renderAddStore()}
          {activeTab === 'profile' && renderProfile()}
        </div>

      </div>

      {/* ================= USER DETAILS MODAL (POPUP) ================= */}
      {selectedUser && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ ...cardStyle, width: '400px', position: 'relative' }}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>User Details</h3>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', color: '#94a3b8', marginBottom: '10px' }}>👤</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <DetailRow label="Name" value={selectedUser.name} />
              <DetailRow label="Email" value={selectedUser.email} />
              <DetailRow label="Address" value={selectedUser.address} />
              <DetailRow label="Role" value={selectedUser.role.replace('_', ' ')} />
              {selectedUser.role === 'STORE_OWNER' && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: '#64748b' }}>Store Rating</span>
                  <span style={{ fontWeight: '600', color: '#0f172a' }}>4.5 <span style={{ color: '#f59e0b' }}>⭐⭐⭐⭐⭐</span> <span style={{ color: '#10b981', fontSize: '12px' }}>(Store Owner)</span></span>
                </div>
              )}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '30px' }}>
              <button onClick={() => setSelectedUser(null)} style={btnSecondary}>Close</button>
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

const DetailRow = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
    <span style={{ color: '#64748b' }}>{label}</span>
    <span style={{ fontWeight: '600', color: '#0f172a' }}>{value}</span>
  </div>
);

const StatCard = ({ title, value, trend, icon, iconColor, iconBg }) => (
  <div style={{ ...cardStyle, display: 'flex', justifyContent: 'space-between', padding: '20px' }}>
    <div>
      <p style={{ margin: '0 0 8px 0', color: '#64748b', fontSize: '13px' }}>{title}</p>
      <h2 style={{ margin: '0 0 8px 0', color: '#0f172a', fontSize: '28px' }}>{value}</h2>
      <p style={{ margin: 0, fontSize: '12px', color: '#10b981' }}>{trend} <span style={{ color: '#94a3b8' }}>from last month</span></p>
    </div>
    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: iconBg, color: iconColor, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px' }}>{icon}</div>
  </div>
);

const cardStyle = { backgroundColor: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' };
const sidebarBtnStyle = { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', textAlign: 'left', transition: '0.2s' };
const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' };
const labelStyle = { display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '6px' };
const btnPrimary = { backgroundColor: '#2563eb', color: 'white', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', fontSize: '14px' };
const btnSecondary = { backgroundColor: 'white', color: '#0f172a', padding: '10px 20px', borderRadius: '8px', border: '1px solid #cbd5e1', fontWeight: '600', cursor: 'pointer', fontSize: '14px' };
const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const thStyle = { padding: '14px', borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#64748b', fontSize: '13px', fontWeight: '600', backgroundColor: '#f8fafc' };
const tdStyle = { padding: '16px 14px', borderBottom: '1px solid #e2e8f0', color: '#0f172a', fontSize: '14px' };
const actionIcon = { cursor: 'pointer', margin: '0 5px', color: '#64748b' };

export default AdminDashboard;