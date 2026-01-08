import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StatCard({ title, value, change, isPositive, icon: Icon, changeText = 'vs last month' }) {
  return (
    <div className="kpi-card">
      <div className="kpi-card-info">
        <div className="kpi-title">
          {Icon && <Icon size={16} />}
          <span>{title}</span>
        </div>
        <div className="kpi-value">{value}</div>
        <div className="kpi-footer">
          {change !== undefined && (
            <span className={`kpi-footer ${isPositive ? 'positive' : 'negative'}`}>
              {isPositive ? <ArrowUpRight size={14} style={{ marginRight: '2px', verticalAlign: 'middle' }} /> : <ArrowDownRight size={14} style={{ marginRight: '2px', verticalAlign: 'middle' }} />}
              {change}%
            </span>
          )}
          <span style={{ color: 'var(--text-muted)', marginLeft: '6px' }}>{changeText}</span>
        </div>
      </div>
      <div className="kpi-icon-container">
        {Icon && <Icon size={22} />}
      </div>
    </div>
  );
}
