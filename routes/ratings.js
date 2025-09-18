const express = require('express');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Rate a store
router.post('/', auth, (req, res) => {
  const { storeId, rating } = req.body;
  db.query(
    'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE rating = ?',
    [req.user.id, storeId, rating, rating],
    (err) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json({ message: 'Rating submitted successfully' });
    }
  );
});

// Get user ratings
router.get('/user', auth, (req, res) => {
  db.query('SELECT * FROM ratings WHERE user_id = ?', [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

module.exports = router;
