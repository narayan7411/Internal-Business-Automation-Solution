const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Initialize database and start server
db.init()
  .then(() => {
    // Start server
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });

// Routes

// Get all maintenance records
app.get('/api/maintenance', (req, res) => {
  db.getAllMaintenance((err, records) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(records);
  });
});

// Get single maintenance record
app.get('/api/maintenance/:id', (req, res) => {
  const id = req.params.id;
  db.getMaintenanceById(id, (err, record) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!record) {
      return res.status(404).json({ error: 'Record not found' });
    }
    res.json(record);
  });
});

// Create new maintenance record
app.post('/api/maintenance', (req, res) => {
  const { equipment_name, equipment_type, issue_description, priority, assigned_technician, status } = req.body;
  
  if (!equipment_name || !equipment_type || !issue_description) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  db.createMaintenance({
    equipment_name,
    equipment_type,
    issue_description,
    priority: priority || 'Medium',
    assigned_technician: assigned_technician || 'Unassigned',
    status: status || 'Pending'
  }, (err, id) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id, message: 'Maintenance record created successfully' });
  });
});

// Update maintenance record
app.put('/api/maintenance/:id', (req, res) => {
  const id = req.params.id;
  const { equipment_name, equipment_type, issue_description, priority, assigned_technician, status, resolution_notes } = req.body;

  db.updateMaintenance(id, {
    equipment_name,
    equipment_type,
    issue_description,
    priority,
    assigned_technician,
    status,
    resolution_notes
  }, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Maintenance record updated successfully' });
  });
});

// Delete maintenance record
app.delete('/api/maintenance/:id', (req, res) => {
  const id = req.params.id;
  db.deleteMaintenance(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Maintenance record deleted successfully' });
  });
});

// Get dashboard statistics
app.get('/api/stats', (req, res) => {
  db.getStats((err, stats) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(stats);
  });
});
