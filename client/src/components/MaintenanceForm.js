import React, { useState, useEffect } from 'react';
import './MaintenanceForm.css';
import { createMaintenanceRecord, updateMaintenanceRecord } from '../services/api';

const MaintenanceForm = ({ record, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    equipment_name: '',
    equipment_type: '',
    issue_description: '',
    priority: 'Medium',
    assigned_technician: 'Unassigned',
    status: 'Pending',
    resolution_notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (record) {
      setFormData({
        equipment_name: record.equipment_name || '',
        equipment_type: record.equipment_type || '',
        issue_description: record.issue_description || '',
        priority: record.priority || 'Medium',
        assigned_technician: record.assigned_technician || 'Unassigned',
        status: record.status || 'Pending',
        resolution_notes: record.resolution_notes || ''
      });
    }
  }, [record]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.equipment_name.trim()) {
      newErrors.equipment_name = 'Equipment name is required';
    }
    if (!formData.equipment_type.trim()) {
      newErrors.equipment_type = 'Equipment type is required';
    }
    if (!formData.issue_description.trim()) {
      newErrors.issue_description = 'Issue description is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      if (record) {
        await updateMaintenanceRecord(record.id, formData);
      } else {
        await createMaintenanceRecord(formData);
      }
      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving record:', error);
      alert('Error saving record. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{record ? 'Edit Maintenance Record' : 'New Maintenance Record'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="maintenance-form">
          <div className="form-group">
            <label htmlFor="equipment_name">
              Equipment Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="equipment_name"
              name="equipment_name"
              value={formData.equipment_name}
              onChange={handleChange}
              className={errors.equipment_name ? 'error' : ''}
              placeholder="e.g., Treadmill #5"
            />
            {errors.equipment_name && (
              <span className="error-message">{errors.equipment_name}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="equipment_type">
              Equipment Type <span className="required">*</span>
            </label>
            <input
              type="text"
              id="equipment_type"
              name="equipment_type"
              value={formData.equipment_type}
              onChange={handleChange}
              className={errors.equipment_type ? 'error' : ''}
              placeholder="e.g., Cardio Equipment, Weight Machine"
            />
            {errors.equipment_type && (
              <span className="error-message">{errors.equipment_type}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="issue_description">
              Issue Description <span className="required">*</span>
            </label>
            <textarea
              id="issue_description"
              name="issue_description"
              value={formData.issue_description}
              onChange={handleChange}
              className={errors.issue_description ? 'error' : ''}
              rows="4"
              placeholder="Describe the issue or maintenance needed..."
            />
            {errors.issue_description && (
              <span className="error-message">{errors.issue_description}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="assigned_technician">Assigned Technician</label>
            <input
              type="text"
              id="assigned_technician"
              name="assigned_technician"
              value={formData.assigned_technician}
              onChange={handleChange}
              placeholder="e.g., John Smith"
            />
          </div>

          {formData.status === 'Completed' && (
            <div className="form-group">
              <label htmlFor="resolution_notes">Resolution Notes</label>
              <textarea
                id="resolution_notes"
                name="resolution_notes"
                value={formData.resolution_notes}
                onChange={handleChange}
                rows="3"
                placeholder="Describe what was done to resolve the issue..."
              />
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : (record ? 'Update' : 'Create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MaintenanceForm;
