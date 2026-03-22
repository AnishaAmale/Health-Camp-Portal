// ============================================
//  Registration Routes - Camp Registration
// ============================================

const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// POST /api/registrations - Register for a camp
router.post('/', async (req, res) => {
    try {
        const { user_id, camp_id, full_name, email, phone, age, gender, address, medical_history, emergency_contact } = req.body;

        // Check if already registered for this camp
        const [existing] = await pool.query(
            'SELECT id FROM registrations WHERE email = ? AND camp_id = ?',
            [email, camp_id]
        );
        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'You are already registered for this camp' });
        }

        // Insert registration
        const [result] = await pool.query(
            `INSERT INTO registrations (user_id, camp_id, full_name, email, phone, age, gender, address, medical_history, emergency_contact)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [user_id || null, camp_id, full_name, email, phone, age, gender, address, medical_history, emergency_contact]
        );

        res.status(201).json({
            success: true,
            message: 'Registration successful! You will receive a confirmation shortly.',
            id: result.insertId
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ success: false, message: 'Server error during registration' });
    }
});

// GET /api/registrations - Get all registrations (admin)
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT r.*, c.title AS camp_title, c.date AS camp_date
             FROM registrations r
             LEFT JOIN camps c ON r.camp_id = c.id
             ORDER BY r.registered_at DESC`
        );
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Error fetching registrations:', error);
        res.status(500).json({ success: false, message: 'Server error fetching registrations' });
    }
});

// GET /api/registrations/user/:userId - Get registrations by user
router.get('/user/:userId', async (req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT r.*, c.title AS camp_title, c.date AS camp_date, c.location AS camp_location
             FROM registrations r
             LEFT JOIN camps c ON r.camp_id = c.id
             WHERE r.user_id = ?
             ORDER BY r.registered_at DESC`,
            [req.params.userId]
        );
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Error fetching user registrations:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
