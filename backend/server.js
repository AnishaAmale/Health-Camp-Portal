// ============================================
//  Health Camp Portal - Backend Server
//  Express.js + MySQL (healthcamp_db)
// ============================================

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection, initDatabase } = require('./config/db');

// Import Routes
const campRoutes = require('./routes/campRoutes');
const authRoutes = require('./routes/authRoutes');
const registrationRoutes = require('./routes/registrationRoutes');
const contactRoutes = require('./routes/contactRoutes');
const doctorRoutes = require('./routes/doctorRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================
//  Middleware
// ============================================
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================================
//  API Routes
// ============================================
app.use('/api/camps', campRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/doctors', doctorRoutes);

// ============================================
//  Health Check Route
// ============================================
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Health Camp Portal API is running',
        timestamp: new Date().toISOString()
    });
});

// Root Route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Health Camp Portal API',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            camps: '/api/camps',
            auth: '/api/auth/login | /api/auth/register',
            registrations: '/api/registrations',
            contacts: '/api/contacts',
            doctors: '/api/doctors'
        }
    });
});

// ============================================
//  404 Handler
// ============================================
app.use((req, res) => {
    res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// ============================================
//  Error Handler
// ============================================
app.use((err, req, res, next) => {
    console.error('Server Error:', err.stack);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// ============================================
//  Start Server
// ============================================
const startServer = async () => {
    console.log('');
    console.log('🏥 Health Camp Portal — Starting Backend...');

    // Step 1: Auto-create database + tables from schema.sql
    console.log('🔧 Running database auto-initialization...');
    const dbReady = await initDatabase();

    // Step 2: Confirm connection
    if (dbReady) {
        await testConnection();
    } else {
        console.warn('⚠️  Server starting without database. Check MySQL credentials in .env');
    }

    app.listen(PORT, () => {
        console.log('');
        console.log('🏥 ==========================================');
        console.log('   Health Camp Portal - Backend Server');
        console.log('🏥 ==========================================');
        console.log(`   🚀 Server running on: http://localhost:${PORT}`);
        console.log(`   📋 API Docs:          http://localhost:${PORT}/`);
        console.log(`   💓 Health Check:       http://localhost:${PORT}/api/health`);
        console.log('🏥 ==========================================');
        console.log('');
    });
};

startServer();
