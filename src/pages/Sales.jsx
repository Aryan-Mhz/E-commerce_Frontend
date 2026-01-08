import React, { useState } from 'react';
import { DollarSign, ShoppingCart, Percent, TrendingUp } from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar 
} from 'recharts';
import StatCard from '../components/StatCard';

export default function Sales() {
  const [timeRange, setTimeRange] = useState('This Month');

  // Sales trend line data
  const salesTrendData = [
    { name: 'Jan', Sales: 4800 },
    { name: 'Feb', Sales: 3900 },
    { name: 'Mar', Sales: 5300 },
    { name: 'Apr', Sales: 5100 },
    { name: 'May', Sales: 6200 },
    { name: 'Jun', Sales: 5900 },
    { name: 'Jul', Sales: 7100 },
  ];

  const salesByCategoryData = [
    { name: 'Electronics', value: 400 },
    { name: 'Clothing', value: 300 },
    { name: 'Home & Garden', value: 200 },
    { name: 'Books', value: 150 },
    { name: 'Sports', value: 100 },
  ];

  const dailySalesTrendData = [
    { name: 'Mon', Sales: 1000 },
    { name: 'Tue', Sales: 1200 },
    { name: 'Wed', Sales: 900 },
    { name: 'Thu', Sales: 1500 },
    { name: 'Fri', Sales: 1800 },
    { name: 'Sat', Sales: 1300 },
    { name: 'Sun', Sales: 1100 },
  ];

  const colors = [
    'var(--color-indigo)',
    'var(--color-violet)',
    'var(--color-pink)',
    'var(--color-emerald)',
    'var(--color-amber)',
  ];

  // Custom Tooltip
  const CustomSalesTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: '#0f172a',
          border: '1px solid var(--border-subtle)',
          borderRadius: '10px',
          padding: '12px 16px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
        }}>
          <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</p>
          <p style={{ margin: '4px 0 0', fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-indigo)' }}>
            Sales: ${payload[0].value.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="page-container">
      {/* 4 KPIs grid */}
      <div className="kpi-grid">
        <StatCard title="Total Revenue" value="$1,234,567" change={12.3} isPositive={true} icon={DollarSign} changeText="gross sales" />
        <StatCard title="Avg. Order Value" value="$78.90" change={2.1} isPositive={true} icon={ShoppingCart} changeText="per transaction" />
        <StatCard title="Conversion Rate" value="3.45%" change={0.8} isPositive={true} icon={Percent} changeText="visit to order" />
        <StatCard title="Sales Growth" value="12.3%" change={4.2} isPositive={true} icon={TrendingUp} changeText="quarter-over-quarter" />
      </div>

      {/* Main Charts: Area Sales Overview */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr', marginBottom: '32px' }}>
        <div className="chart-card">
          <div className="chart-card-header">
            <h3 className="chart-title">Sales Overview</h3>
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="custom-select"
            >
              <option value="This Month">This Month</option>
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="This Year">This Year</option>
            </select>
          </div>
          <div className="chart-container" style={{ minHeight: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesTrendData} margin={{ top: 10, right: 15, left: -5, bottom: 5 }}>
                <defs>
                  {/* Glowing SVG filter */}
                  <filter id="glow-area" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-indigo)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--color-indigo)" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--text-muted)" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="var(--text-muted)" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip content={<CustomSalesTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="Sales" 
                  stroke="var(--color-indigo)" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#areaGradient)" 
                  filter="url(#glow-area)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Category and Daily charts */}
      <div className="dashboard-grid">
        {/* Sales by Category (Pie Chart) */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3 className="chart-title">Sales by Category</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={salesByCategoryData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {salesByCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, 'Sales']} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '0.775rem' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Sales Trend (Bar Chart) */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3 className="chart-title">Daily Sales Trend</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailySalesTrendData} margin={{ top: 10, right: 15, left: -5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--text-muted)" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="var(--text-muted)" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip content={<CustomSalesTooltip />} />
                <Bar 
                  dataKey="Sales" 
                  fill="var(--color-emerald)" 
                  radius={[8, 8, 0, 0]} 
                  maxBarSize={38}
                  style={{ filter: 'drop-shadow(0 0 4px rgba(16, 185, 129, 0.3))' }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
