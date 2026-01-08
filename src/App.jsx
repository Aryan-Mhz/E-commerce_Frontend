import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Page Views
import Overview from './pages/Overview';
import Products from './pages/Products';
import Users from './pages/Users';
import Sales from './pages/Sales';
import Orders from './pages/Orders';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Centralized Dynamic E-Commerce States
  const [products, setProducts] = useState([
    { id: '1', name: 'Wireless Earbuds', category: 'Electronics', price: '$59.99', stock: 143, sales: 1200 },
    { id: '2', name: 'Leather Wallet', category: 'Accessories', price: '$39.99', stock: 89, sales: 800 },
    { id: '3', name: 'Smart Watch', category: 'Electronics', price: '$139.99', stock: 56, sales: 650 },
    { id: '4', name: 'Yoga Mat', category: 'Fitness', price: '$29.99', stock: 210, sales: 950 },
    { id: '5', name: 'Coffee Maker', category: 'Home', price: '$79.99', stock: 78, sales: 720 }
  ]);

  const [users, setUsers] = useState([
    { id: '1', name: 'Akhilesh Pathak', email: 'pakhi@example.com', role: 'Customer', status: 'Active' },
    { id: '2', name: 'Vicky Kumar', email: 'vicky@example.com', role: 'Admin', status: 'Active' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'Customer', status: 'Inactive' },
    { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'Customer', status: 'Active' },
    { id: '5', name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Moderator', status: 'Active' }
  ]);

  const [orders, setOrders] = useState([
    { id: 'ORD001', customer: 'Akhilesh Pathak', total: '$119.98', status: 'Delivered', date: '2026-05-24' },
    { id: 'ORD002', customer: 'Vicky Kumar', total: '$139.99', status: 'Shipped', date: '2026-05-25' },
    { id: 'ORD003', customer: 'Bob Johnson', total: '$39.99', status: 'Processing', date: '2026-05-25' },
    { id: 'ORD004', customer: 'Alice Brown', total: '$79.99', status: 'Delivered', date: '2026-05-26' },
    { id: 'ORD005', customer: 'Charlie Wilson', total: '$59.99', status: 'Pending', date: '2026-05-27' }
  ]);

  // Tab View Routing logic
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview products={products} users={users} orders={orders} />;
      case 'products':
        return <Products products={products} setProducts={setProducts} />;
      case 'users':
        return <Users users={users} setUsers={setUsers} />;
      case 'sales':
        return <Sales />;
      case 'orders':
        return <Orders orders={orders} setOrders={setOrders} />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Overview products={products} users={users} orders={orders} />;
    }
  };

  return (
    <div className="app-container">
      {/* 1. Sidebar Nav */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main content grid */}
      <main className="main-content">
        {/* 2. Responsive Header */}
        <Header 
          activeTab={activeTab} 
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        {/* 3. Page tab content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {renderActiveTab()}
        </div>
      </main>
    </div>
  );
}
