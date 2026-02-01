const http = require('http');

console.log('🚀 Iron Lady Maintenance System - CRUD Demo\n');
console.log('='.repeat(60));

// Helper function to make HTTP requests
function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function demo() {
  try {
    // 1. READ - Get all records
    console.log('\n📖 1. READ - Getting all maintenance records...');
    const getAll = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/maintenance',
      method: 'GET'
    });
    console.log(`   Status: ${getAll.status}`);
    console.log(`   Records found: ${getAll.data.length}`);
    
    // 2. CREATE - Add new records
    console.log('\n➕ 2. CREATE - Adding new maintenance records...');
    
    const records = [
      {
        equipment_name: 'Elliptical Machine #3',
        equipment_type: 'Cardio Equipment',
        issue_description: 'Display screen not working',
        priority: 'Medium',
        assigned_technician: 'Sarah Johnson',
        status: 'In Progress'
      },
      {
        equipment_name: 'Bench Press Station',
        equipment_type: 'Weight Equipment',
        issue_description: 'Safety bar mechanism needs adjustment',
        priority: 'High',
        assigned_technician: 'Mike Davis',
        status: 'Pending'
      },
      {
        equipment_name: 'Rowing Machine #2',
        equipment_type: 'Cardio Equipment',
        issue_description: 'Regular maintenance check completed',
        priority: 'Low',
        assigned_technician: 'John Smith',
        status: 'Completed',
        resolution_notes: 'Lubricated chain, tightened bolts, tested all functions - working perfectly'
      }
    ];
    
    const createdIds = [];
    for (const record of records) {
      const createResult = await makeRequest({
        hostname: 'localhost',
        port: 5000,
        path: '/api/maintenance',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      }, JSON.stringify(record));
      
      if (createResult.status === 201) {
        createdIds.push(createResult.data.id);
        console.log(`   ✓ Created: ${record.equipment_name} (ID: ${createResult.data.id})`);
      }
    }
    
    // 3. READ - Get updated list
    console.log('\n📖 3. READ - Getting updated records...');
    const getAllAfter = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/maintenance',
      method: 'GET'
    });
    console.log(`   Total records: ${getAllAfter.data.length}`);
    
    // 4. UPDATE - Update a record
    if (createdIds.length > 0) {
      console.log('\n✏️  4. UPDATE - Updating record...');
      const updateId = createdIds[0];
      const updateData = {
        equipment_name: 'Elliptical Machine #3',
        equipment_type: 'Cardio Equipment',
        issue_description: 'Display screen not working - replaced LCD panel',
        priority: 'Medium',
        assigned_technician: 'Sarah Johnson',
        status: 'Completed',
        resolution_notes: 'Replaced LCD display panel, tested all functions - working correctly'
      };
      
      const updateResult = await makeRequest({
        hostname: 'localhost',
        port: 5000,
        path: `/api/maintenance/${updateId}`,
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      }, JSON.stringify(updateData));
      
      console.log(`   ✓ Updated record ID ${updateId}: ${updateResult.data.message}`);
    }
    
    // 5. READ - Get single record
    if (createdIds.length > 0) {
      console.log('\n📖 5. READ - Getting single record...');
      const getOne = await makeRequest({
        hostname: 'localhost',
        port: 5000,
        path: `/api/maintenance/${createdIds[0]}`,
        method: 'GET'
      });
      console.log(`   Equipment: ${getOne.data.equipment_name}`);
      console.log(`   Status: ${getOne.data.status}`);
      console.log(`   Resolution: ${getOne.data.resolution_notes || 'N/A'}`);
    }
    
    // 6. GET STATS
    console.log('\n📊 6. DASHBOARD STATS...');
    const stats = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/stats',
      method: 'GET'
    });
    console.log(`   Total Records: ${stats.data.total}`);
    console.log(`   Pending: ${stats.data.pending}`);
    console.log(`   In Progress: ${stats.data.in_progress}`);
    console.log(`   Completed: ${stats.data.completed}`);
    console.log(`   High Priority: ${stats.data.high_priority}`);
    
    // 7. DELETE - Delete a record (optional demo)
    console.log('\n🗑️  7. DELETE - Deleting a test record...');
    if (createdIds.length > 1) {
      const deleteId = createdIds[createdIds.length - 1];
      const deleteResult = await makeRequest({
        hostname: 'localhost',
        port: 5000,
        path: `/api/maintenance/${deleteId}`,
        method: 'DELETE'
      });
      console.log(`   ✓ Deleted record ID ${deleteId}: ${deleteResult.data.message}`);
    }
    
    // Final stats
    console.log('\n📊 FINAL STATS...');
    const finalStats = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/stats',
      method: 'GET'
    });
    console.log(`   Total Records: ${finalStats.data.total}`);
    console.log(`   Completion Rate: ${Math.round((finalStats.data.completed / finalStats.data.total) * 100)}%`);
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ All CRUD operations completed successfully!');
    console.log('\n🌐 Frontend is available at: http://localhost:3000');
    console.log('🔧 Backend API is available at: http://localhost:5000/api');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

demo();
