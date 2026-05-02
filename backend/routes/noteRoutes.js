const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken } = require('../middleware/auth');

router.get('/', verifyToken, async (req, res) => {
// Ensure 'notes' is lowercase and 'user_id' has an underscore
const [rows] = await db.execute('SELECT * FROM notes WHERE user_id = ?', [req.user.id]);
    res.json(rows);
});

router.post('/', verifyToken, async (req, res) => {
    const { title, content } = req.body;
    await db.execute('INSERT INTO notes (title, content, user_id) VALUES (?, ?, ?)', [title, content, req.user.id]);
    res.status(201).json({ message: "Note Created" });
});

module.exports = router;