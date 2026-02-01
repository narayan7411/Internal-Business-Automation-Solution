import React, { useState } from 'react';
import './MaintenanceList.css';
import axios from 'axios';

const MaintenanceList = ({ records, onEdit, onDelete, onUpdate }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const filteredRecords = records.filter(record => {
    if (filter === 'all') return true;
    return record.status.toLowerCase() === filter.toLowerCase();
  });

  const sortedRecords = [...filteredRecords].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.created_at) - new Date(a.created_at);
    } else if (sortBy === 'oldest') {
      return new Date(a.created_at) - new Date(b.created_at);
    } else if (sortBy === 'priority') {
      const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
      return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
    }
    return 0;
  });

  const handleStatusChange = async (id, newStatus) => {
    try {
      const record = records.find(r => r.id === id);
      await axios.put(`http://localhost:5000/api/maintenance/${id}`, {
        ...record,
        status: newStatus
      });
      onUpdate();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating status');
    }
  };

  const getStatusBadgeClass = (status) => {
    const statusMap = {
      'Pending': 'badge-pending',
      'In Progress': 'badge-in-progress',
      'Completed': 'badge-completed'
    };
    return statusMap[status] || 'badge-default';
  };

  const getPriorityBadgeClass = (priority) => {
    const priorityMap = {
      'High': 'badge-high',
      'Medium': 'badge-medium',
      'Low': 'badge-low'
    };
    return priorityMap[priority] || 'badge-default';
  };

  if (records.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔧</div>
        <h3>No Maintenance Records</h3>
        <p>Create your first maintenance record to get started</p>
      </div>
    );
  }

  return (
    <div className="maintenance-list">
      <div className="list-controls">
        <div className="filter-group">
          <label>Filter by Status:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="in progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="sort-group">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>

      <div className="records-grid">
        {sortedRecords.map(record => (
          <div key={record.id} className="record-card">
            <div className="record-header">
              <h3>{record.equipment_name}</h3>
              <div className="badges">
                <span className={`badge ${getStatusBadgeClass(record.status)}`}>
                  {record.status}
                </span>
                <span className={`badge ${getPriorityBadgeClass(record.priority)}`}>
                  {record.priority}
                </span>
              </div>
            </div>

            <div className="record-body">
              <div className="record-field">
                <strong>Type:</strong> {record.equipment_type}
              </div>
              <div className="record-field">
                <strong>Issue:</strong> {record.issue_description}
              </div>
              <div className="record-field">
                <strong>Technician:</strong> {record.assigned_technician}
              </div>
              {record.resolution_notes && (
                <div className="record-field">
                  <strong>Resolution Notes:</strong> {record.resolution_notes}
                </div>
              )}
              <div className="record-field">
                <strong>Created:</strong> {new Date(record.created_at).toLocaleDateString()}
              </div>
            </div>

            <div className="record-actions">
              <select
                value={record.status}
                onChange={(e) => handleStatusChange(record.id, e.target.value)}
                className="status-select"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              <button className="btn btn-secondary" onClick={() => onEdit(record)}>
                Edit
              </button>
              <button className="btn btn-danger" onClick={() => onDelete(record.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MaintenanceList;
