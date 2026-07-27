const { pool } = require('../config/db');

// GET /api/food?category=
exports.getFoodItems = async (req, res) => {
  try {
    const { category } = req.query;
    let sql = 'SELECT * FROM food_items WHERE 1=1';
    const params = [];

    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }
    sql += ' ORDER BY name ASC';

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error('getFoodItems error:', err.message);
    res.status(500).json({ message: 'Server error fetching food items.' });
  }
};

exports.getFoodById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM food_items WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Food item not found.' });
    res.json(rows[0]);
  } catch (err) {
    console.error('getFoodById error:', err.message);
    res.status(500).json({ message: 'Server error fetching food item.' });
  }
};
