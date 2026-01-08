import React, { useState } from 'react';
import { User, Bell, Shield, Palette } from 'lucide-react';

export default function Settings() {
  const [profile, setProfile] = useState({
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@example.com',
    role: 'Administrator'
  });

  const [accent, setAccent] = useState('indigo'); // indigo, emerald, pink
  
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    updates: true,
  });

  const [twoFactor, setTwoFactor] = useState(false);

  // Active theme switcher
  const handleAccentChange = (color) => {
    setAccent(color);
    // Remove existing accent classes
    document.body.classList.remove('accent-emerald', 'accent-pink');
    
    // Add custom accent class
    if (color === 'emerald') {
      document.body.classList.add('accent-emerald');
    } else if (color === 'pink') {
      document.body.classList.add('accent-pink');
    }
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    alert('Profile settings saved successfully!');
  };

  return (
    <div className="page-container">
      {/* 1. Profile Settings */}
      <div className="settings-section">
        <h3 className="settings-section-title">
          <User size={18} style={{ color: 'var(--color-indigo)' }} />
          <span>Profile Settings</span>
        </h3>
        
        <div className="settings-profile-container">
          <div className="settings-avatar-edit">
            <div 
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                border: '2px solid var(--color-indigo)',
                boxShadow: 'var(--glow-indigo)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontWeight: '700',
                fontSize: '1.8rem',
                fontFamily: 'var(--font-display)'
              }}
            >
              {profile.name.split(' ').map(n => n.charAt(0)).join('')}
            </div>
            <div className="settings-avatar-overlay">
              <span style={{ fontSize: '0.725rem', color: '#fff', fontWeight: 600 }}>Change</span>
            </div>
          </div>
          <div className="settings-profile-info">
            <h3>{profile.name}</h3>
            <p>{profile.role} • Active Session</p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} style={{ maxWidth: '640px' }}>
          <div className="settings-grid">
            <div className="form-group">
              <label className="form-label">Display Name</label>
              <input 
                type="text" 
                name="name" 
                className="form-input" 
                value={profile.name}
                onChange={handleProfileChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                name="email" 
                className="form-input" 
                value={profile.email}
                onChange={handleProfileChange}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
            Save Profile Details
          </button>
        </form>
      </div>

      {/* 2. Theme Customization */}
      <div className="settings-section">
        <h3 className="settings-section-title">
          <Palette size={18} style={{ color: 'var(--color-indigo)' }} />
          <span>Theme Style Customization</span>
        </h3>
        
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Select your primary dashboard glowing highlight accent color:
        </p>

        <div className="theme-button-group">
          <button 
            className={`theme-btn ${accent === 'indigo' ? 'active' : ''}`}
            onClick={() => handleAccentChange('indigo')}
          >
            <span className="theme-color-dot" style={{ backgroundColor: '#6366f1' }}></span>
            <span>Midnight Indigo</span>
          </button>

          <button 
            className={`theme-btn ${accent === 'emerald' ? 'active' : ''}`}
            onClick={() => handleAccentChange('emerald')}
          >
            <span className="theme-color-dot" style={{ backgroundColor: '#10b981' }}></span>
            <span>Forest Emerald</span>
          </button>

          <button 
            className={`theme-btn ${accent === 'pink' ? 'active' : ''}`}
            onClick={() => handleAccentChange('pink')}
          >
            <span className="theme-color-dot" style={{ backgroundColor: '#ec4899' }}></span>
            <span>Sleek Pink</span>
          </button>
        </div>
      </div>

      {/* 3. Notification Settings */}
      <div className="settings-section">
        <h3 className="settings-section-title">
          <Bell size={18} style={{ color: 'var(--color-indigo)' }} />
          <span>Alerts & Notifications</span>
        </h3>

        <div style={{ maxWidth: '640px' }}>
          <div className="toggle-switch-container" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <div>
              <div className="toggle-switch-label">Email Notifications</div>
              <div className="toggle-switch-desc">Receive security alerts and weekly gross profit analytical summaries.</div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={notifications.email} 
                onChange={() => handleToggle('email')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="toggle-switch-container" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <div>
              <div className="toggle-switch-label">Push Notifications</div>
              <div className="toggle-switch-desc">Receive real-time alerts whenever a new order is paid or low stock warnings occur.</div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={notifications.push} 
                onChange={() => handleToggle('push')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="toggle-switch-container">
            <div>
              <div className="toggle-switch-label">System Feature Updates</div>
              <div className="toggle-switch-desc">Be notified of new e-commerce layout updates and tool integrations.</div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={notifications.updates} 
                onChange={() => handleToggle('updates')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* 4. Security Configuration */}
      <div className="settings-section" style={{ marginBottom: 0 }}>
        <h3 className="settings-section-title">
          <Shield size={18} style={{ color: 'var(--color-indigo)' }} />
          <span>Security Preferences</span>
        </h3>

        <div style={{ maxWidth: '640px' }}>
          <div className="toggle-switch-container" style={{ marginBottom: '24px' }}>
            <div>
              <div className="toggle-switch-label">Two-Factor Authentication (2FA)</div>
              <div className="toggle-switch-desc">Add a security shield layer to your administrator logins.</div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={twoFactor} 
                onChange={() => setTwoFactor(!twoFactor)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert('Password updated successfully!'); }}>
            <div className="form-group" style={{ maxWidth: '320px' }}>
              <label className="form-label">Current Password</label>
              <input type="password" name="cur-pass" className="form-input" placeholder="••••••••" />
            </div>
            <div className="form-group" style={{ maxWidth: '320px' }}>
              <label className="form-label">New Secure Password</label>
              <input type="password" name="new-pass" className="form-input" placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-secondary" style={{ padding: '10px 20px' }}>
              Update Security Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
