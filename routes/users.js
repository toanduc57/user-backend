// routes/users.js - Định nghĩa các API endpoint cho users

const express = require('express');
const router  = express.Router();
const { query, queryOne } = require('../database');

// GET /api/users - Lấy tất cả users
router.get('/', (req, res) => {
  try {
    const users = query('SELECT * FROM users');
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/users/:id - Lấy 1 user theo ID
router.get('/:id', (req, res) => {
  try {
    const user = queryOne('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy user' });
    }
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
