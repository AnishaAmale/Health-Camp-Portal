const { pool } = require('./config/db');

async function fixSchema() {
    try {
        console.log('Checking for missing columns in users table...');
        const [columns] = await pool.query('DESCRIBE users');
        const columnNames = columns.map(c => c.Field);

        if (!columnNames.includes('age')) {
            console.log('Adding "age" column...');
            await pool.query('ALTER TABLE users ADD COLUMN age INT AFTER phone');
        }
        if (!columnNames.includes('gender')) {
            console.log('Adding "gender" column...');
            await pool.query("ALTER TABLE users ADD COLUMN gender ENUM('male', 'female', 'other') AFTER age");
        }
        if (!columnNames.includes('address')) {
            console.log('Adding "address" column...');
            await pool.query('ALTER TABLE users ADD COLUMN address TEXT AFTER gender');
        }

        console.log('Checking for missing columns in registrations table...');
        const [regColumns] = await pool.query('DESCRIBE registrations');
        const regColumnNames = regColumns.map(c => c.Field);

        if (!regColumnNames.includes('medical_history')) {
            console.log('Adding "medical_history" column to registrations...');
            await pool.query('ALTER TABLE registrations ADD COLUMN medical_history TEXT AFTER address');
        }
        if (!regColumnNames.includes('emergency_contact')) {
            console.log('Adding "emergency_contact" column to registrations...');
            await pool.query('ALTER TABLE registrations ADD COLUMN emergency_contact VARCHAR(20) AFTER medical_history');
        }

        console.log('✅ Schema check/repair complete.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Schema repair failed:', error.message);
        process.exit(1);
    }
}

fixSchema();
