import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import MaintenanceList from './components/MaintenanceList';
import MaintenanceForm from './components/MaintenanceForm';
import { getMaintenanceRecords, getStats } from './services/api';

function App() {
  const [maintenanceRecords, setMaintenanceRecords] = useState([]);
  const [stats, setStats] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [records, statistics] = await Promise.all([
        getMaintenanceRecords(),
        getStats()
      ]);
      setMaintenanceRecords(records);
      setStats(statistics);
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Error loading data. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingRecord(null);
    setShowForm(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingRecord(null);
    loadData();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this maintenance record?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/maintenance/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          loadData();
        } else {
          alert('Error deleting record');
        }
      } catch (error) {
        console.error('Error deleting record:', error);
        alert('Error deleting record');
      }
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🏋️ Iron Lady Maintenance System</h1>
        <p>Streamline equipment maintenance and reduce downtime</p>
      </header>

      <div className="app-container">
        <Dashboard stats={stats} loading={loading} />
        
        <div className="main-content">
          <div className="content-header">
            <h2>Maintenance Records</h2>
            <button className="btn btn-primary" onClick={handleCreate}>
              + New Maintenance Record
            </button>
          </div>

          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <MaintenanceList
              records={maintenanceRecords}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onUpdate={loadData}
            />
          )}
        </div>
      </div>

      {showForm && (
        <MaintenanceForm
          record={editingRecord}
          onClose={handleFormClose}
          onSave={loadData}
        />
      )}
    </div>
  );
}

export default App;
