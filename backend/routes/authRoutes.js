const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

router.post('/register', async (req, res) => {
    const { username, password, role } = req.body;
    const hashedPwd = await bcrypt.hash(password, 10);
    try {
        await db.execute('INSERT INTO Users (username, password, role) VALUES (?, ?, ?)', [username, hashedPwd, role || 'user']);
        res.status(201).json({ message: "User Registered" });
    } catch (err) { res.status(400).json({ error: err.message }); }
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const [rows] = await db.execute('SELECT * FROM Users WHERE username = ?', [username]);
    const user = rows[0];

    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, role: user.role });
    } else {
        res.status(400).json({ message: "Invalid Credentials" });
    }
});

module.exports = router;