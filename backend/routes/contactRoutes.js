// ============================================
//  Contact Routes - Contact Messages
// ============================================

const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// POST /api/contacts - Submit contact message
router.post('/', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
        }

        const [result] = await pool.query(
            'INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)',
            [name, email, subject, message]
        );

        res.status(201).json({
            success: true,
            message: 'Your message has been sent successfully! We will get back to you soon.',
            id: result.insertId
        });
    } catch (error) {
        console.error('Error submitting contact:', error);
        res.status(500).json({ success: false, message: 'Server error submitting message' });
    }
});

// GET /api/contacts - Get all contact messages (admin)
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM contacts ORDER BY created_at DESC'
        );
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Error fetching contacts:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
