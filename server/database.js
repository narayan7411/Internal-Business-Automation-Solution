const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, 'maintenance.db');

let db = null;

const init = () => {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) {
        console.error('Error opening database:', err);
        reject(err);
        return;
      }

      // Create tables
      db.run(`
        CREATE TABLE IF NOT EXISTS maintenance_records (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          equipment_name TEXT NOT NULL,
          equipment_type TEXT NOT NULL,
          issue_description TEXT NOT NULL,
          priority TEXT DEFAULT 'Medium',
          assigned_technician TEXT DEFAULT 'Unassigned',
          status TEXT DEFAULT 'Pending',
          resolution_notes TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('Error creating table:', err);
          reject(err);
          return;
        }
        console.log('Database initialized successfully');
        resolve();
      });
    });
  });
};

const getAllMaintenance = (callback) => {
  db.all(
    'SELECT * FROM maintenance_records ORDER BY created_at DESC',
    [],
    callback
  );
};

const getMaintenanceById = (id, callback) => {
  db.get(
    'SELECT * FROM maintenance_records WHERE id = ?',
    [id],
    callback
  );
};

const createMaintenance = (data, callback) => {
  const { equipment_name, equipment_type, issue_description, priority, assigned_technician, status } = data;
  db.run(
    `INSERT INTO maintenance_records 
     (equipment_name, equipment_type, issue_description, priority, assigned_technician, status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [equipment_name, equipment_type, issue_description, priority, assigned_technician, status],
    function(err) {
      if (err) {
        callback(err);
        return;
      }
      callback(null, this.lastID);
    }
  );
};

const updateMaintenance = (id, data, callback) => {
  const { equipment_name, equipment_type, issue_description, priority, assigned_technician, status, resolution_notes } = data;
  db.run(
    `UPDATE maintenance_records 
     SET equipment_name = ?, equipment_type = ?, issue_description = ?, 
         priority = ?, assigned_technician = ?, status = ?, resolution_notes = ?,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [equipment_name, equipment_type, issue_description, priority, assigned_technician, status, resolution_notes, id],
    function(err) {
      if (err) {
        callback(err);
        return;
      }
      callback(null);
    }
  );
};

const deleteMaintenance = (id, callback) => {
  db.run(
    'DELETE FROM maintenance_records WHERE id = ?',
    [id],
    function(err) {
      if (err) {
        callback(err);
        return;
      }
      callback(null);
    }
  );
};

const getStats = (callback) => {
  db.all(
    `SELECT 
      COUNT(*) as total,
      SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending,
      SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) as in_progress,
      SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed,
      SUM(CASE WHEN priority = 'High' THEN 1 ELSE 0 END) as high_priority
     FROM maintenance_records`,
    [],
    (err, rows) => {
      if (err) {
        callback(err);
        return;
      }
      callback(null, rows[0] || { total: 0, pending: 0, in_progress: 0, completed: 0, high_priority: 0 });
    }
  );
};

module.exports = {
  init,
  getAllMaintenance,
  getMaintenanceById,
  createMaintenance,
  updateMaintenance,
  deleteMaintenance,
  getStats
};
