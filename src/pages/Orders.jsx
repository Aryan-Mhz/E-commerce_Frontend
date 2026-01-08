import React, { useState } from 'react';
import { ShoppingCart, Clock, CheckCircle, DollarSign, Search, Trash2 } from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import StatCard from '../components/StatCard';

export default function Orders({ orders, setOrders }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Dynamic statistics calculations
  const totalOrders = orders.length;
  const pendingOrdersCount = orders.filter(o => o.status === 'Pending').length;
  const completedOrdersCount = orders.filter(o => o.status === 'Delivered').length;

  const totalRevenueVal = orders.reduce((sum, o) => {
    const total = parseFloat(o.total.replace('$', '').replace(',', ''));
    return sum + total;
  }, 0);
  const totalRevenueText = `$${totalRevenueVal.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  // Filter orders
  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.customer.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          o.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Daily orders line data
  const dailyOrdersData = [
    { name: '07/01', orders: 48 },
    { name: '07/02', orders: 54 },
    { name: '07/03', orders: 51 },
    { name: '07/04', orders: 60 },
    { name: '07/05', orders: 56 },
    { name: '07/06', orders: 58 },
    { name: '07/07', orders: 61 },
  ];

  // Donut chart status calculations
  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  const statusColors = {
    'Delivered': 'var(--color-emerald)',
    'Shipped': 'var(--color-cyan)',
    'Processing': 'var(--color-indigo)',
    'Pending': 'var(--color-amber)',
  };

  const donutData = Object.keys(statusCounts).map(status => ({
    name: status,
    value: statusCounts[status],
  }));

  // Fallback defaults
  const defaultDonutData = [
    { name: 'Delivered', value: 47 },
    { name: 'Shipped', value: 24 },
    { name: 'Processing', value: 18 },
    { name: 'Pending', value: 12 },
  ];

  const donutDataToRender = donutData.length > 0 ? donutData : defaultDonutData;

  // Handle status update
  const handleStatusChange = (orderId, nextStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: nextStatus } : o));
  };

  // Delete order
  const handleDeleteOrder = (orderId) => {
    if (window.confirm('Are you sure you want to cancel / delete this order?')) {
      setOrders(orders.filter(o => o.id !== orderId));
    }
  };

  return (
    <div className="page-container">
      {/* 4 KPIs grid */}
      <div className="kpi-grid">
        <StatCard title="Total Orders" value={totalOrders.toLocaleString()} change={4.2} isPositive={true} icon={ShoppingCart} changeText="placed orders" />
        <StatCard title="Pending Orders" value={pendingOrdersCount} change={-8.5} isPositive={false} icon={Clock} changeText="requiring attention" />
        <StatCard title="Completed Orders" value={completedOrdersCount.toLocaleString()} change={12.4} isPositive={true} icon={CheckCircle} changeText="delivered orders" />
        <StatCard title="Total Revenue" value={totalRevenueText} change={15.4} isPositive={true} icon={DollarSign} changeText="from fulfilled orders" />
      </div>

      {/* Charts Row */}
      <div className="dashboard-grid">
        {/* Daily Orders Line Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3 className="chart-title">Daily Orders</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyOrdersData} margin={{ top: 10, right: 15, left: -5, bottom: 5 }}>
                <defs>
                  <filter id="glow-orders" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="orders" 
                  stroke="var(--color-violet)" 
                  strokeWidth={3} 
                  dot={{ r: 4, stroke: 'var(--bg-main)', strokeWidth: 2, fill: 'var(--color-violet)' }}
                  filter="url(#glow-orders)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status Distribution (Donut Chart) */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3 className="chart-title">Order Status Distribution</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutDataToRender}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {donutDataToRender.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={statusColors[entry.name] || 'var(--color-indigo)'} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} orders`, name]} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '0.775rem' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Orders Table list */}
      <div className="table-card">
        <div className="table-header-bar">
          <h3 className="table-title">Order List</h3>
          <div className="table-actions">
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="custom-select"
              style={{ padding: '10px 16px' }}
            >
              <option value="All">All Statuses</option>
              <option value="Delivered">Delivered</option>
              <option value="Shipped">Shipped</option>
              <option value="Processing">Processing</option>
              <option value="Pending">Pending</option>
            </select>

            <div className="search-input-wrapper">
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Search orders..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '30px' }}>
                    No orders found matching search criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--color-indigo)' }}>
                      {order.id}
                    </td>
                    <td style={{ fontWeight: 600 }}>{order.customer}</td>
                    <td style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>{order.total}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`badge ${order.status.toLowerCase()}`}
                        style={{ border: 'none', cursor: 'pointer', paddingRight: '22px', appearance: 'none', backgroundImage: 'url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23a1a1aa\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 6px center', backgroundSize: '12px' }}
                      >
                        <option value="Delivered">Delivered</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Processing">Processing</option>
                        <option value="Pending">Pending</option>
                      </select>
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>{order.date}</td>
                    <td>
                      <div className="action-btn-group">
                        <button 
                          className="action-btn delete" 
                          onClick={() => handleDeleteOrder(order.id)}
                          aria-label={`Cancel Order ${order.id}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
