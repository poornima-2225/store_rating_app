const express = require('express');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all stores
// Get all stores (with average rating)
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        s.id, s.name, s.email, s.address, s.owner_id, s.created_at,
        IFNULL(AVG(r.rating), 0) AS average_rating,
        COUNT(r.id) AS total_ratings
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      GROUP BY s.id, s.name, s.email, s.address, s.owner_id, s.created_at
    `);

    const stores = rows.map(row => ({
      ...row,
      average_rating: Number(row.average_rating),
      total_ratings: Number(row.total_ratings)
    }));

    res.json(stores);
  } catch (err) {
    console.error('Error fetching stores:', err);
    res.status(500).json({ error: err.message });
  }
});




// Create store (store owner or admin)
router.post('/', auth, (req, res) => {
  if (!['admin', 'store_owner'].includes(req.user.role)) {
    return res.status(403).json({ error: 'Only store owners or admins can add stores' });
  }

  const { name, email, address } = req.body;
  db.query(
    'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
    [name, email, address, req.user.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json({ id: result.insertId, name, email, address });
    }
  );
});

module.exports = router;
