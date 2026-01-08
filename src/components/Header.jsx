import React from 'react';
import { Menu, Bell, Search, User } from 'lucide-react';

export default function Header({ activeTab, mobileOpen, setMobileOpen }) {
  const getTabTitle = (tab) => {
    switch (tab) {
      case 'overview': return 'Overview';
      case 'products': return 'Products';
      case 'users': return 'Users';
      case 'sales': return 'Sales Dashboard';
      case 'orders': return 'Orders';
      case 'analytics': return 'Analytics Deep-Dive';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  };

  return (
    <header className="header">
      <div className="header-title-section">
        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <Menu size={22} />
        </button>
        <h1>{getTabTitle(activeTab)}</h1>
      </div>

      <div className="header-actions">
        {/* Mock Search trigger */}
        <button className="header-btn" aria-label="Search">
          <Search size={18} />
        </button>

        {/* Mock Notification trigger */}
        <button className="header-btn" aria-label="Notifications" style={{ position: 'relative' }}>
          <Bell size={18} />
          <span style={{
            position: 'absolute',
            top: '4px',
            right: '4px',
            width: '6px',
            height: '6px',
            backgroundColor: 'var(--color-pink)',
            borderRadius: '50%',
            boxShadow: 'var(--glow-pink)'
          }}></span>
        </button>

        {/* User Badge */}
        <div className="user-profile-badge">
          <div 
            className="user-avatar" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              background: 'var(--color-indigo)', 
              color: 'white', 
              fontWeight: '700', 
              fontSize: '0.8rem',
              boxShadow: 'var(--glow-indigo)'
            }}
          >
            SJ
          </div>
          <span className="user-name" style={{ display: 'none', display: 'inline-block' }}>Sarah Jenkins</span>
        </div>
      </div>
    </header>
  );
}
