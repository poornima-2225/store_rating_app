const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Register
router.post('/register', [
  body('name').isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isLength({ min: 8 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, password, address } = req.body;

  db.query('SELECT id FROM users WHERE email = ?', [email], async (err, results) => {
    if (results.length > 0) return res.status(400).json({ error: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    db.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, "user")',
      [name, email, hashedPassword, address],
      (err, result) => {
        if (err) return res.status(500).json({ error: 'Database error' });

        const token = jwt.sign({ id: result.insertId, role: 'user' }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, user: { id: result.insertId, name, email, address, role: 'user' } });
      }
    );
  });
});

// Login
router.post('/login', [
  body('email').isEmail(),
  body('password').exists()
], (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
    if (results.length === 0) return res.status(400).json({ error: 'Invalid credentials' });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  });
});

// Get current user
router.get('/me', auth, (req, res) => {
  db.query('SELECT id, name, email, address, role FROM users WHERE id = ?', [req.user.id], (err, results) => {
    if (results.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ user: results[0] });
  });
});

module.exports = router;
