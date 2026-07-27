const { pool } = require('../config/db');

// GET /api/drinks?category=
exports.getDrinks = async (req, res) => {
  try {
    const { category } = req.query;
    let sql = 'SELECT * FROM drinks WHERE 1=1';
    const params = [];

    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }
    sql += ' ORDER BY name ASC';

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error('getDrinks error:', err.message);
    res.status(500).json({ message: 'Server error fetching drinks.' });
  }
};

exports.getDrinkById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM drinks WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Drink not found.' });
    res.json(rows[0]);
  } catch (err) {
    console.error('getDrinkById error:', err.message);
    res.status(500).json({ message: 'Server error fetching drink.' });
  }
};
