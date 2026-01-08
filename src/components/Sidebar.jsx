import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  DollarSign, 
  ShoppingCart, 
  TrendingUp, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  
  const menuItems = [
    { id: 'overview', name: 'Overview', icon: LayoutDashboard },
    { id: 'products', name: 'Products', icon: ShoppingBag },
    { id: 'users', name: 'Users', icon: Users },
    { id: 'sales', name: 'Sales', icon: DollarSign },
    { id: 'orders', name: 'Orders', icon: ShoppingCart },
    { id: 'analytics', name: 'Analytics', icon: TrendingUp },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setMobileOpen(false); // Close mobile drawer on selection
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      {/* Brand Logo Header */}
      <div className="sidebar-logo">
        <ShoppingCart size={24} style={{ color: 'var(--color-indigo)', flexShrink: 0 }} />
        <span className="logo-text" style={{ fontStyle: 'normal' }}>ShopAdmin</span>
      </div>

      {/* Navigation Menu */}
      <ul className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <button
                className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => handleTabClick(item.id)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  width: '100%', 
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <Icon size={18} style={{ flexShrink: 0 }} />
                <span className="menu-text">{item.name}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Sidebar Collapse Toggle at Bottom (Desktop Only) */}
      <div 
        className="sidebar-toggle" 
        onClick={() => setCollapsed(!collapsed)}
        style={{ display: 'flex', alignItems: 'center', width: '100%', background: 'none', border: 'none' }}
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        <span className="menu-text" style={{ fontWeight: 500 }}>Collapse Menu</span>
      </div>
    </aside>
  );
}
