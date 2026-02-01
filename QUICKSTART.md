# Quick Start Guide

## Fast Setup (3 Steps)

### 1. Install All Dependencies
```bash
npm run install-all
```

### 2. Start Backend Server
Open a terminal and run:
```bash
npm start
```
Wait for: `Server running on http://localhost:5000`

### 3. Start Frontend
Open a **new terminal** and run:
```bash
cd client
npm start
```
The browser will automatically open to `http://localhost:3000`

## That's It! 🎉

You now have a fully functional Equipment Maintenance Management System running.

## First Steps

1. **View the Dashboard** - See statistics about maintenance records
2. **Create a Record** - Click "New Maintenance Record" to add equipment
3. **Try CRUD Operations**:
   - **Create**: Add new maintenance requests
   - **Read**: View all records with filtering
   - **Update**: Edit records or change status
   - **Delete**: Remove records you no longer need

## Troubleshooting

**Port already in use?**
- Backend: Change `PORT` in `server/index.js` (line 7)
- Frontend: React will ask to use a different port automatically

**Database errors?**
- The database file (`server/maintenance.db`) is created automatically
- Delete it to start fresh if needed

**Dependencies not installing?**
- Make sure you have Node.js v14+ installed
- Try: `npm install` in root, then `cd client && npm install`

## Need Help?

See the full README.md for detailed documentation.
