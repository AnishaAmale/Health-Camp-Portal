// ============================================
//  Database Connection - healthcamp_db
//  MySQL2 with Connection Pool + Auto-Init
// ============================================

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Create a connection pool for better performance
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'healthcamp_db',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
    multipleStatements: true   // needed to run the whole schema.sql at once
});

// ============================================
//  Auto-Initialize Database Schema
//  Runs schema.sql on first startup if tables
//  don't exist yet — safe to call every time
// ============================================
const initDatabase = async () => {
    let connection;
    try {
        // First connect WITHOUT specifying the database so we can create it
        const tempPool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            port: process.env.DB_PORT || 3306,
            multipleStatements: true
        });

        connection = await tempPool.getConnection();

        // Create the database if it doesn't exist
        await connection.query(
            `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'healthcamp_db'}\``
        );
        console.log(`📦 Database "${process.env.DB_NAME || 'healthcamp_db'}" ensured.`);
        connection.release();
        await tempPool.end();

        // Now run schema.sql using the main pool (which targets healthcamp_db)
        const schemaPath = path.join(__dirname, 'schema.sql');
        if (fs.existsSync(schemaPath)) {
            const schema = fs.readFileSync(schemaPath, 'utf8');
            // Run the schema — CREATE TABLE IF NOT EXISTS is idempotent & safe
            const conn = await pool.getConnection();
            await conn.query(schema);
            conn.release();
            console.log('📋 Database schema auto-initialized (tables created if missing).');
        } else {
            console.warn('⚠️  schema.sql not found. Skipping auto-init.');
        }

        return true;
    } catch (error) {
        console.error('❌ Database auto-init failed:', error.message);
        if (connection) connection.release();
        return false;
    }
};

// ============================================
//  Test Connection Only (no init)
// ============================================
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Database connected successfully to "healthcamp_db"');
        console.log(`   Host     : ${process.env.DB_HOST || 'localhost'}`);
        console.log(`   Port     : ${process.env.DB_PORT || 3306}`);
        console.log(`   Database : ${process.env.DB_NAME || 'healthcamp_db'}`);
        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        return false;
    }
};

module.exports = { pool, testConnection, initDatabase };
