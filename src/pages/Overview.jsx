import React from 'react';
import { DollarSign, Users, ShoppingBag, Percent } from 'lucide-react';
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
  Cell, 
  BarChart, 
  Bar 
} from 'recharts';
import StatCard from '../components/StatCard';

export default function Overview({ products, users, orders }) {
  // Dynamic statistics calculations
  const totalSalesVal = orders.reduce((sum, o) => {
    if (o.status === 'Delivered' || o.status === 'Shipped' || o.status === 'Processing') {
      return sum + parseFloat(o.total.replace('$', '').replace(',', ''));
    }
    return sum;
  }, 0);

  const totalSalesText = `$${totalSalesVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const totalProductsText = products.length.toString();
  const totalUsersText = users.length.toLocaleString();

  // Mock data matching screenshots
  const salesOverviewData = [
    { name: 'Jul', Sales: 4200 },
    { name: 'Aug', Sales: 3800 },
    { name: 'Sep', Sales: 5100 },
    { name: 'Oct', Sales: 4600 },
    { name: 'Nov', Sales: 5400 },
    { name: 'Dec', Sales: 7200 },
    { name: 'Jan', Sales: 6100 },
    { name: 'Feb', Sales: 5900 },
    { name: 'Mar', Sales: 6800 },
    { name: 'Apr', Sales: 6300 },
    { name: 'May', Sales: 7100 },
    { name: 'Jun', Sales: 7600 },
  ];

  // Category distribution data based on actual product state
  const categoryCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const pieColors = [
    'var(--color-indigo)',
    'var(--color-violet)',
    'var(--color-pink)',
    'var(--color-emerald)',
    'var(--color-amber)',
  ];

  const categoryDistributionData = Object.keys(categoryCounts).map((cat, idx) => ({
    name: cat,
    value: categoryCounts[cat],
  })).sort((a, b) => b.value - a.value);

  // Fallback default if products empty
  const defaultPieData = [
    { name: 'Electronics', value: 31 },
    { name: 'Clothing', value: 22 },
    { name: 'Home & Garden', value: 19 },
    { name: 'Books', value: 14 },
    { name: 'Sports & Outdoors', value: 13 },
  ];

  const pieDataToRender = categoryDistributionData.length > 0 ? categoryDistributionData : defaultPieData;

  const salesByChannelData = [
    { name: 'Online', Sales: 44000 },
    { name: 'Retail', Sales: 18000 },
    { name: 'Wholesale', Sales: 12000 },
    { name: 'Affiliate', Sales: 7000 },
  ];

  // Beautiful Custom Dark Tooltip
  const CustomChartTooltip = ({ active, payload, label }) => {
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
            {payload[0].name}: {typeof payload[0].value === 'number' && payload[0].name.includes('Rate') 
              ? `${payload[0].value}%` 
              : payload[0].value.toLocaleString('en-US', { style: payload[0].name.includes('Sales') ? 'currency' : 'decimal', currency: 'USD', maximumFractionDigits: 0 })}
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
        <StatCard 
          title="Total Sales" 
          value={orders.length > 5 ? totalSalesText : "$12,345.00"} 
          change={12.5} 
          isPositive={true} 
          icon={DollarSign} 
        />
        <StatCard 
          title="New Users" 
          value={users.length > 5 ? totalUsersText : "1,234"} 
          change={8.2} 
          isPositive={true} 
          icon={Users} 
        />
        <StatCard 
          title="Total Products" 
          value={totalProductsText} 
          change={3.4} 
          isPositive={true} 
          icon={ShoppingBag} 
        />
        <StatCard 
          title="Conversion Rate" 
          value="12.5%" 
          change={2.1} 
          isPositive={false} 
          icon={Percent} 
        />
      </div>

      {/* Main Charts Layout */}
      <div className="dashboard-grid">
        {/* Sales Overview Line Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3 className="chart-title">Sales Overview</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesOverviewData} margin={{ top: 10, right: 15, left: -5, bottom: 5 }}>
                <defs>
                  {/* Glowing SVG filter */}
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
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
                <Tooltip content={<CustomChartTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="Sales" 
                  stroke="var(--color-indigo)" 
                  strokeWidth={3} 
                  dot={{ r: 4, stroke: 'var(--bg-main)', strokeWidth: 2, fill: 'var(--color-indigo)' }}
                  activeDot={{ r: 6, stroke: 'var(--color-indigo)', strokeWidth: 2, fill: '#fff' }}
                  filter="url(#glow)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution Pie Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3 className="chart-title">Category Distribution</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieDataToRender}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieDataToRender.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} items`, name]} />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle" 
                  iconSize={8}
                  wrapperStyle={{ fontSize: '0.775rem', paddingTop: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Secondary Bottom Grid: Sales by Channel */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="chart-card" style={{ minHeight: '320px' }}>
          <div className="chart-card-header">
            <h3 className="chart-title">Sales by Channel</h3>
          </div>
          <div className="chart-container" style={{ minHeight: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByChannelData} margin={{ top: 10, right: 15, left: -5, bottom: 5 }}>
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
                  tickFormatter={(v) => `$${v/1000}k`}
                />
                <Tooltip content={<CustomChartTooltip />} />
                <Bar 
                  dataKey="Sales" 
                  fill="url(#barGradient)" 
                  radius={[8, 8, 0, 0]} 
                  maxBarSize={48}
                >
                  {salesByChannelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
