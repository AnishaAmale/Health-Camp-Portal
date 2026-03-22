const http = require('http');

const data = JSON.stringify({
    full_name: 'Verified User',
    email: 'verified_' + Date.now() + '@test.com',
    password: 'password123',
    phone: '9876543210',
    age: 28,
    gender: 'female',
    address: '123 Verified St'
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        console.log('STATUS:', res.statusCode);
        console.log('BODY:', body);
        if (res.statusCode === 201) {
            console.log('✅ Registration API Verified Successfully.');
            process.exit(0);
        } else {
            console.error('❌ Registration API Verification Failed.');
            process.exit(1);
        }
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
    process.exit(1);
});

req.write(data);
req.end();
