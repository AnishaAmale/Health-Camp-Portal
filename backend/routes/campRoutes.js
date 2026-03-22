// ============================================
//  Camp Routes - CRUD operations
// ============================================

const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// GET /api/camps - Get all camps
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM camps ORDER BY date ASC'
        );
        // Parse JSON fields
        const camps = rows.map(camp => ({
            ...camp,
            services: typeof camp.services === 'string' ? JSON.parse(camp.services) : camp.services,
            doctors: typeof camp.doctors === 'string' ? JSON.parse(camp.doctors) : camp.doctors
        }));
        res.json({ success: true, data: camps });
    } catch (error) {
        console.error('Error fetching camps:', error);
        res.status(500).json({ success: false, message: 'Server error fetching camps' });
    }
});

// GET /api/camps/:id - Get camp by ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM camps WHERE id = ?', [req.params.id]
        );
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Camp not found' });
        }
        const camp = {
            ...rows[0],
            services: typeof rows[0].services === 'string' ? JSON.parse(rows[0].services) : rows[0].services,
            doctors: typeof rows[0].doctors === 'string' ? JSON.parse(rows[0].doctors) : rows[0].doctors
        };
        res.json({ success: true, data: camp });
    } catch (error) {
        console.error('Error fetching camp:', error);
        res.status(500).json({ success: false, message: 'Server error fetching camp' });
    }
});

// POST /api/camps - Create a new camp (admin)
router.post('/', async (req, res) => {
    try {
        const { title, date, location, image, short_description, services, doctors, schedule, max_participants } = req.body;
        const [result] = await pool.query(
            `INSERT INTO camps (title, date, location, image, short_description, services, doctors, schedule, max_participants)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [title, date, location, image, short_description, JSON.stringify(services), JSON.stringify(doctors), schedule, max_participants || 100]
        );
        res.status(201).json({ success: true, message: 'Camp created successfully', id: result.insertId });
    } catch (error) {
        console.error('Error creating camp:', error);
        res.status(500).json({ success: false, message: 'Server error creating camp' });
    }
});

// PUT /api/camps/:id - Update a camp
router.put('/:id', async (req, res) => {
    try {
        const { title, date, location, image, short_description, services, doctors, schedule, max_participants, status } = req.body;
        const [result] = await pool.query(
            `UPDATE camps SET title=?, date=?, location=?, image=?, short_description=?, services=?, doctors=?, schedule=?, max_participants=?, status=?
             WHERE id=?`,
            [title, date, location, image, short_description, JSON.stringify(services), JSON.stringify(doctors), schedule, max_participants, status, req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Camp not found' });
        }
        res.json({ success: true, message: 'Camp updated successfully' });
    } catch (error) {
        console.error('Error updating camp:', error);
        res.status(500).json({ success: false, message: 'Server error updating camp' });
    }
});

// DELETE /api/camps/:id - Delete a camp
router.delete('/:id', async (req, res) => {
    try {
        const [result] = await pool.query(
            'DELETE FROM camps WHERE id = ?', [req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Camp not found' });
        }
        res.json({ success: true, message: 'Camp deleted successfully' });
    } catch (error) {
        console.error('Error deleting camp:', error);
        res.status(500).json({ success: false, message: 'Server error deleting camp' });
    }
});

module.exports = router;
