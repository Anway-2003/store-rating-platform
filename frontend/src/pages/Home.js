import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  // Smooth Scroll Function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ fontFamily: '"Inter", sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* ================= NAVBAR ================= */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 1000, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 50px', backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <div onClick={() => scrollToSection('home')} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '20px', fontWeight: 'bold', color: '#0f172a', cursor: 'pointer' }}>
          <div style={{ backgroundColor: '#2563eb', color: 'white', padding: '5px 10px', borderRadius: '8px' }}>★</div>
          Rating App
        </div>
        
        <div style={{ display: 'flex', gap: '30px', fontWeight: '600', color: '#64748b' }}>
          <span onClick={() => scrollToSection('home')} style={navLinkStyle}>Home</span>
          <span onClick={() => scrollToSection('features')} style={navLinkStyle}>Features</span>
          <span onClick={() => scrollToSection('how-it-works')} style={navLinkStyle}>How It Works</span>
          <span onClick={() => scrollToSection('about-us')} style={navLinkStyle}>About Us</span>
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <button onClick={() => navigate('/login')} style={{ padding: '10px 20px', backgroundColor: 'white', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', color: '#0f172a', transition: '0.2s' }}>👤 Login</button>
          <button onClick={() => navigate('/register')} style={{ padding: '10px 20px', backgroundColor: '#2563eb', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', color: 'white', transition: '0.2s' }}>👤+ Sign Up</button>
        </div>
      </nav>

      {/* ================= HERO SECTION (HOME) ================= */}
      <div id="home" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '100px 50px', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
        <div style={{ flex: 1, paddingRight: '50px' }}>
          <h1 style={{ fontSize: '64px', fontWeight: '800', color: '#0f172a', lineHeight: '1.1', margin: '0 0 20px 0', letterSpacing: '-1px' }}>
            Rate Stores.<br />Share Experiences.<br />
            <span style={{ color: '#2563eb' }}>Help Others Decide.</span>
          </h1>
          <p style={{ fontSize: '18px', color: '#64748b', marginBottom: '40px', lineHeight: '1.6', maxWidth: '500px' }}>
            Our platform helps users rate stores, share honest feedback, and discover the best places around. Built for transparency.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <button onClick={() => navigate('/login')} style={{ padding: '16px 32px', backgroundColor: '#2563eb', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: '16px', cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}>
              🏪 Explore Stores
            </button>
            <button onClick={() => scrollToSection('how-it-works')} style={{ padding: '16px 32px', backgroundColor: 'white', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: '600', fontSize: '16px', cursor: 'pointer', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '10px' }}>
              Learn More ↓
            </button>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <div style={{ width: '320px', height: '580px', backgroundColor: 'white', border: '12px solid #0f172a', borderRadius: '40px', padding: '20px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
             <div style={{ backgroundColor: '#2563eb', color: 'white', padding: '15px', borderRadius: '12px', textAlign: 'center', fontWeight: 'bold', marginBottom: '20px' }}>← Store Rating</div>
             <div style={{ height: '180px', backgroundColor: '#e0e7ff', borderRadius: '12px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '70px' }}>🏪</div>
             <h3 style={{ textAlign: 'center', margin: '0 0 10px 0', fontSize: '24px', color: '#0f172a' }}>Tech Mart</h3>
             <div style={{ display: 'flex', justifyContent: 'center', color: '#f59e0b', fontSize: '28px', letterSpacing: '2px', marginBottom: '10px' }}>★★★★☆</div>
             <p style={{ textAlign: 'center', margin: '0 0 30px 0', color: '#64748b', fontSize: '15px' }}>4.2/5 (128 reviews)</p>
             <button style={{ width: '100%', padding: '16px', backgroundColor: '#2563eb', border: 'none', borderRadius: '8px', fontWeight: '600', color: 'white', fontSize: '16px' }}>Rate Now</button>
          </div>
          
          <div style={{ position: 'absolute', top: '80px', left: '-60px', backgroundColor: '#2563eb', color: 'white', padding: '15px 25px', borderRadius: '12px', fontSize: '24px', boxShadow: '0 10px 15px rgba(37,99,235,0.2)' }}>★★★★★</div>
          <div style={{ position: 'absolute', bottom: '120px', right: '-40px', backgroundColor: '#10b981', color: 'white', width: '70px', height: '70px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', boxShadow: '0 10px 15px rgba(16,185,129,0.2)' }}>👍</div>
        </div>
      </div>

      {/* ================= FEATURES SECTION ================= */}
      <div id="features" style={{ backgroundColor: 'white', padding: '100px 50px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '36px', margin: '0 0 60px 0', color: '#0f172a' }}>Why Use <span style={{ color: '#2563eb' }}>Rating App</span>?</h2>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', maxWidth: '1200px', margin: '0 auto', flexWrap: 'wrap' }}>
          <FeatureCard icon="👥" color="#3b82f6" bg="#eff6ff" title="For Users" desc="Discover top-rated stores in your area. Share your honest experience to help the community." />
          <FeatureCard icon="🏪" color="#10b981" bg="#ecfdf5" title="For Store Owners" desc="Claim your store, get valuable customer feedback, and improve your services to build trust." />
          <FeatureCard icon="🛡️" color="#8b5cf6" bg="#f5f3ff" title="For Admins" desc="Manage the entire platform, oversee users, and ensure ratings remain authentic and spam-free." />
          <FeatureCard icon="📊" color="#f59e0b" bg="#fffbeb" title="Real-time Analytics" desc="Dynamic dashboards providing real-time insights, average ratings, and store performance." />
        </div>
      </div>

      {/* ================= HOW IT WORKS SECTION ================= */}
      <div id="how-it-works" style={{ padding: '100px 50px', backgroundColor: '#f8fafc', textAlign: 'center' }}>
        <h2 style={{ fontSize: '36px', margin: '0 0 15px 0', color: '#0f172a' }}>How It Works</h2>
        <p style={{ color: '#64748b', fontSize: '18px', marginBottom: '60px' }}>Three simple steps to make your voice heard.</p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', maxWidth: '1000px', margin: '0 auto' }}>
          <StepCard number="1" title="Create an Account" desc="Sign up as a normal user in less than a minute." />
          <StepCard number="2" title="Find a Store" desc="Search our directory for the store you recently visited." />
          <StepCard number="3" title="Leave a Rating" desc="Give stars and submit. It reflects instantly on the dashboard!" />
        </div>
      </div>

      {/* ================= STATS SECTION ================= */}
      <div style={{ padding: '0 50px 100px 50px', display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', backgroundColor: 'white', padding: '50px', borderRadius: '24px', width: '100%', maxWidth: '1200px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
          <Stat icon="👥" color="#3b82f6" value="1,250+" label="Users Registered" />
          <Stat icon="🏪" color="#10b981" value="320+" label="Stores Listed" />
          <Stat icon="⭐" color="#f59e0b" value="2,543+" label="Ratings Submitted" />
          <Stat icon="📊" color="#8b5cf6" value="4.2/5" label="Average Rating" />
        </div>
      </div>

      {/* ================= ABOUT US / FOOTER ================= */}
      <footer id="about-us" style={{ backgroundColor: '#0f172a', color: 'white', padding: '60px 50px 30px 50px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e293b', paddingBottom: '40px', marginBottom: '30px' }}>
          <div style={{ maxWidth: '400px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>
              <div style={{ backgroundColor: '#2563eb', padding: '5px 10px', borderRadius: '8px' }}>★</div>
              Rating App
            </div>
            <p style={{ color: '#94a3b8', lineHeight: '1.6', fontSize: '15px' }}>
              We are a dedicated team of developers building a transparent and authentic platform for store reviews. Our mission is to bridge the gap between businesses and customers through honest feedback.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '80px' }}>
            <div>
              <h4 style={{ fontSize: '18px', marginBottom: '20px', color: '#f8fafc' }}>Quick Links</h4>
              <p onClick={() => scrollToSection('home')} style={footerLinkStyle}>Home</p>
              <p onClick={() => scrollToSection('features')} style={footerLinkStyle}>Features</p>
              <p onClick={() => scrollToSection('how-it-works')} style={footerLinkStyle}>How it works</p>
            </div>
            <div>
              <h4 style={{ fontSize: '18px', marginBottom: '20px', color: '#f8fafc' }}>Account</h4>
              <p onClick={() => navigate('/login')} style={footerLinkStyle}>Login</p>
              <p onClick={() => navigate('/register')} style={footerLinkStyle}>Sign Up</p>
              <p onClick={() => navigate('/admin-dashboard')} style={footerLinkStyle}>Admin Access</p>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', color: '#64748b', fontSize: '14px' }}>
          © {new Date().getFullYear()} Rating App Platform. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

// --- Reusable Mini Components ---
const FeatureCard = ({ icon, color, bg, title, desc }) => (
  <div style={{ flex: '1', minWidth: '250px', padding: '40px 30px', backgroundColor: 'white', border: '1px solid #f1f5f9', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', transition: 'transform 0.2s', cursor: 'default' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
    <div style={{ width: '60px', height: '60px', backgroundColor: bg, color: color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', margin: '0 auto 20px auto' }}>{icon}</div>
    <h3 style={{ margin: '0 0 15px 0', fontSize: '20px', color: '#0f172a' }}>{title}</h3>
    <p style={{ margin: 0, color: '#64748b', fontSize: '15px', lineHeight: '1.5' }}>{desc}</p>
  </div>
);

const StepCard = ({ number, title, desc }) => (
  <div style={{ flex: 1, padding: '30px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', position: 'relative' }}>
    <div style={{ width: '40px', height: '40px', backgroundColor: '#2563eb', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold', margin: '0 auto 20px auto' }}>{number}</div>
    <h3 style={{ margin: '0 0 10px 0', color: '#0f172a', fontSize: '18px' }}>{title}</h3>
    <p style={{ margin: 0, color: '#64748b', fontSize: '14px', lineHeight: '1.5' }}>{desc}</p>
  </div>
);

const Stat = ({ icon, color, value, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
    <div style={{ width: '64px', height: '64px', backgroundColor: `${color}15`, color: color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px' }}>{icon}</div>
    <div style={{ textAlign: 'left' }}>
      <h2 style={{ margin: '0 0 5px 0', fontSize: '36px', color: '#0f172a', fontWeight: '800' }}>{value}</h2>
      <p style={{ margin: 0, color: '#64748b', fontSize: '15px', fontWeight: '500' }}>{label}</p>
    </div>
  </div>
);

// --- Inline Styles ---
const navLinkStyle = { cursor: 'pointer', transition: 'color 0.2s' };
const footerLinkStyle = { color: '#94a3b8', cursor: 'pointer', marginBottom: '10px', fontSize: '15px', transition: 'color 0.2s' };

export default Home;