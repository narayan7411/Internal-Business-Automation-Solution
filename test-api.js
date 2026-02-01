const http = require('http');

// Test stats endpoint
http.get('http://localhost:5000/api/stats', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log('=== STATS ENDPOINT ===');
    console.log(JSON.stringify(JSON.parse(data), null, 2));
    
    // Test maintenance endpoint
    http.get('http://localhost:5000/api/maintenance', (res2) => {
      let data2 = '';
      res2.on('data', (chunk) => { data2 += chunk; });
      res2.on('end', () => {
        console.log('\n=== MAINTENANCE RECORDS ===');
        console.log(JSON.stringify(JSON.parse(data2), null, 2));
        
        // Create a sample record
        const postData = JSON.stringify({
          equipment_name: 'Treadmill #5',
          equipment_type: 'Cardio Equipment',
          issue_description: 'Belt slipping and making noise',
          priority: 'High',
          assigned_technician: 'John Smith',
          status: 'Pending'
        });
        
        const options = {
          hostname: 'localhost',
          port: 5000,
          path: '/api/maintenance',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': postData.length
          }
        };
        
        const req = http.request(options, (res3) => {
          let data3 = '';
          res3.on('data', (chunk) => { data3 += chunk; });
          res3.on('end', () => {
            console.log('\n=== CREATED RECORD ===');
            console.log(JSON.stringify(JSON.parse(data3), null, 2));
            
            // Get all records again
            http.get('http://localhost:5000/api/maintenance', (res4) => {
              let data4 = '';
              res4.on('data', (chunk) => { data4 += chunk; });
              res4.on('end', () => {
                console.log('\n=== ALL RECORDS AFTER CREATE ===');
                console.log(JSON.stringify(JSON.parse(data4), null, 2));
              });
            });
          });
        });
        
        req.on('error', (e) => {
          console.error(`Problem with request: ${e.message}`);
        });
        
        req.write(postData);
        req.end();
      });
    });
  });
}).on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
  console.log('\nMake sure the server is running on port 5000');
});
