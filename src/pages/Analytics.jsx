import React from 'react';
import { Eye, TrendingUp, Monitor, Clock } from 'lucide-react';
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

export default function Analytics() {
  const sessionData = [
    { name: 'Week 1', Current: 4000, Previous: 3200 },
    { name: 'Week 2', Current: 4500, Previous: 3900 },
    { name: 'Week 3', Current: 5100, Previous: 4100 },
    { name: 'Week 4', Current: 4600, Previous: 4800 },
    { name: 'Week 5', Current: 6100, Previous: 5400 },
    { name: 'Week 6', Current: 6800, Previous: 5900 },
  ];

  const deviceData = [
    { name: 'Mobile', value: 55 },
    { name: 'Desktop', value: 35 },
    { name: 'Tablet', value: 10 },
  ];

  const trafficSourceData = [
    { name: 'Organic Search', Sessions: 45000 },
    { name: 'Direct Traffic', Sessions: 22000 },
    { name: 'Social Media', Sessions: 18000 },
    { name: 'Referrals', Sessions: 9000 },
    { name: 'Email Campaigns', Sessions: 6000 },
  ];

  const colors = ['var(--color-indigo)', 'var(--color-cyan)', 'var(--color-pink)'];
  const barColors = [
    'var(--color-indigo)',
    'var(--color-violet)',
    'var(--color-pink)',
    'var(--color-emerald)',
    'var(--color-amber)',
  ];

  return (
    <div className="page-container">
      {/* 4 KPIs grid */}
      <div className="kpi-grid">
        <StatCard title="Page Views" value="567,890" change={18.2} isPositive={true} icon={Eye} changeText="weekly impressions" />
        <StatCard title="Total Sessions" value="123,456" change={12.4} isPositive={true} icon={TrendingUp} changeText="weekly user sessions" />
        <StatCard title="Bounce Rate" value="42.3%" change={-1.5} isPositive={false} icon={Monitor} changeText="session drop rate" />
        <StatCard title="Avg Duration" value="2m 14s" change={8.4} isPositive={true} icon={Clock} changeText="time spent on site" />
      </div>

      {/* Traffic analytics charts */}
      <div className="dashboard-grid">
        {/* Audience Overview Area Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3 className="chart-title">Audience Overview</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sessionData} margin={{ top: 10, right: 15, left: -5, bottom: 5 }}>
                <defs>
                  <linearGradient id="currentGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-indigo)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-indigo)" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="previousGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-violet)" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="var(--color-violet)" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '0.775rem' }} />
                <Area type="monotone" name="Current Week" dataKey="Current" stroke="var(--color-indigo)" strokeWidth={2.5} fillOpacity={1} fill="url(#currentGradient)" />
                <Area type="monotone" name="Previous Week" dataKey="Previous" stroke="var(--color-violet)" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#previousGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Traffic Donut Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3 className="chart-title">Traffic by Device</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Traffic Share']} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '0.775rem' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Traffic source performance bar chart */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="chart-card" style={{ minHeight: '340px' }}>
          <div className="chart-card-header">
            <h3 className="chart-title">Traffic Channels Performance</h3>
          </div>
          <div className="chart-container" style={{ minHeight: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trafficSourceData} margin={{ top: 10, right: 15, left: -5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v/1000}k`} />
                <Tooltip />
                <Bar 
                  dataKey="Sessions" 
                  fill="var(--color-indigo)" 
                  radius={[8, 8, 0, 0]} 
                  maxBarSize={48}
                >
                  {trafficSourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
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
