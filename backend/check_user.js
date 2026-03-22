const { pool } = require('./config/db');

async function checkUser() {
    try {
        const [rows] = await pool.query('SELECT id, full_name, email, age, created_at FROM users ORDER BY created_at DESC LIMIT 5');
        console.log('Recent Users:');
        console.table(rows);
        process.exit(0);
    } catch (error) {
        console.error('Error checking user:', error.message);
        process.exit(1);
    }
}

checkUser();
