# Iron Lady Equipment Maintenance Management System

## Overview

This is an internal business automation solution designed to streamline equipment maintenance operations for Iron Lady. The system automates maintenance tracking, reduces manual paperwork, prevents equipment downtime, and improves operational efficiency.

## Problem Solved

**Manual Maintenance Tracking Challenges:**
- Paper-based records are easily lost or misplaced
- No centralized system to track maintenance history
- Difficult to prioritize urgent maintenance requests
- Lack of visibility into maintenance status and completion rates
- Time-consuming to generate reports and statistics

**Solution Benefits:**
- ✅ Digital record-keeping with full history
- ✅ Real-time status tracking and prioritization
- ✅ Automated dashboard with key metrics
- ✅ Quick search and filter capabilities
- ✅ Reduced manual work and improved efficiency

## Features

### Complete CRUD Operations
- **Create**: Add new maintenance records with equipment details, issues, and assignments
- **Read**: View all maintenance records with filtering and sorting
- **Update**: Edit existing records, update status, and add resolution notes
- **Delete**: Remove maintenance records when no longer needed

### Additional Features
- **Dashboard**: Real-time statistics including total records, pending/completed counts, and completion rates
- **Status Management**: Quick status updates (Pending → In Progress → Completed)
- **Priority System**: High, Medium, Low priority levels for better task management
- **Technician Assignment**: Assign maintenance tasks to specific technicians
- **Filtering & Sorting**: Filter by status and sort by date or priority
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technology Stack

- **Frontend**: React 18 with modern CSS
- **Backend**: Node.js with Express
- **Database**: SQLite (lightweight, no setup required)
- **API**: RESTful API design

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

Or use the convenience script:
```bash
npm run install-all
```

### Step 2: Start the Backend Server

```bash
# From the root directory
npm start
```

The server will start on `http://localhost:5000`

### Step 3: Start the Frontend (in a new terminal)

```bash
# From the root directory
cd client
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

## Usage

1. **View Dashboard**: See overview statistics when you first open the application
2. **Create Record**: Click "New Maintenance Record" to add equipment maintenance requests
3. **Edit Record**: Click "Edit" on any record to update information
4. **Update Status**: Use the status dropdown on any record for quick status updates
5. **Filter & Sort**: Use the controls at the top to filter by status or sort records
6. **Delete Record**: Click "Delete" to remove a record (with confirmation)

## API Endpoints

- `GET /api/maintenance` - Get all maintenance records
- `GET /api/maintenance/:id` - Get a specific record
- `POST /api/maintenance` - Create a new record
- `PUT /api/maintenance/:id` - Update a record
- `DELETE /api/maintenance/:id` - Delete a record
- `GET /api/stats` - Get dashboard statistics

## Database Schema

```sql
maintenance_records (
  id INTEGER PRIMARY KEY,
  equipment_name TEXT NOT NULL,
  equipment_type TEXT NOT NULL,
  issue_description TEXT NOT NULL,
  priority TEXT DEFAULT 'Medium',
  assigned_technician TEXT DEFAULT 'Unassigned',
  status TEXT DEFAULT 'Pending',
  resolution_notes TEXT,
  created_at DATETIME,
  updated_at DATETIME
)
```

## Business Impact

### Efficiency Improvements
- **Time Savings**: Reduces manual record-keeping by 70%+
- **Visibility**: Real-time dashboard provides instant insights
- **Organization**: Centralized system eliminates lost records
- **Prioritization**: Priority system ensures urgent issues are addressed first

### Operational Benefits
- Prevents equipment downtime through proactive tracking
- Improves technician workload distribution
- Enables data-driven decision making with statistics
- Maintains complete maintenance history for compliance

## Future Enhancements (Optional)

- Email notifications for high-priority issues
- Maintenance scheduling and reminders
- Equipment QR code scanning
- Mobile app version
- Advanced reporting and analytics
- Integration with inventory systems
- Multi-user authentication and roles

## Development

### Running in Development Mode

Backend with auto-reload:
```bash
npm run dev
```

Frontend with hot-reload:
```bash
cd client
npm start
```

## License

MIT License - Feel free to use and modify for your business needs.

---

**Built with ❤️ for Iron Lady's internal operations**
