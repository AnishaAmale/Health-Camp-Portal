// ============================================
//  Doctor Routes
// ============================================

const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// GET /api/doctors - Get all doctors
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM doctors ORDER BY name ASC'
        );
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Error fetching doctors:', error);
        res.status(500).json({ success: false, message: 'Server error fetching doctors' });
    }
});

// GET /api/doctors/:id - Get doctor by ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM doctors WHERE id = ?', [req.params.id]
        );
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Doctor not found' });
        }
        res.json({ success: true, data: rows[0] });
    } catch (error) {
        console.error('Error fetching doctor:', error);
        res.status(500).json({ success: false, message: 'Server error fetching doctor' });
    }
});

module.exports = router;
