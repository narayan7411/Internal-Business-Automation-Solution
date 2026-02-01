import React from 'react';
import './Dashboard.css';

const Dashboard = ({ stats, loading }) => {
  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Loading statistics...</div>
      </div>
    );
  }

  const completionRate = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;

  return (
    <div className="dashboard">
      <div className="stat-card">
        <div className="stat-icon">📊</div>
        <div className="stat-content">
          <div className="stat-value">{stats.total || 0}</div>
          <div className="stat-label">Total Records</div>
        </div>
      </div>

      <div className="stat-card pending">
        <div className="stat-icon">⏳</div>
        <div className="stat-content">
          <div className="stat-value">{stats.pending || 0}</div>
          <div className="stat-label">Pending</div>
        </div>
      </div>

      <div className="stat-card in-progress">
        <div className="stat-icon">🔧</div>
        <div className="stat-content">
          <div className="stat-value">{stats.in_progress || 0}</div>
          <div className="stat-label">In Progress</div>
        </div>
      </div>

      <div className="stat-card completed">
        <div className="stat-icon">✅</div>
        <div className="stat-content">
          <div className="stat-value">{stats.completed || 0}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      <div className="stat-card high-priority">
        <div className="stat-icon">⚠️</div>
        <div className="stat-content">
          <div className="stat-value">{stats.high_priority || 0}</div>
          <div className="stat-label">High Priority</div>
        </div>
      </div>

      <div className="stat-card completion">
        <div className="stat-icon">📈</div>
        <div className="stat-content">
          <div className="stat-value">{completionRate}%</div>
          <div className="stat-label">Completion Rate</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
