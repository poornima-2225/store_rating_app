const express = require('express');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Admin stats
router.get('/admin', auth, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Access denied' });

  db.query(
    'SELECT (SELECT COUNT(*) FROM users) as totalUsers, (SELECT COUNT(*) FROM stores) as totalStores, (SELECT COUNT(*) FROM ratings) as totalRatings',
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json(results[0]);
    }
  );
});

module.exports = router;
