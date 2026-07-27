const { pool } = require('../config/db');

// GET /api/rooms?type=&minPrice=&maxPrice=&guests=
exports.getRooms = async (req, res) => {
  try {
    const { type, minPrice, maxPrice, guests } = req.query;
    let sql = 'SELECT * FROM rooms WHERE 1=1';
    const params = [];

    if (type) {
      sql += ' AND type = ?';
      params.push(type);
    }
    if (minPrice) {
      sql += ' AND price >= ?';
      params.push(Number(minPrice));
    }
    if (maxPrice) {
      sql += ' AND price <= ?';
      params.push(Number(maxPrice));
    }
    if (guests) {
      sql += ' AND guests >= ?';
      params.push(Number(guests));
    }
    sql += ' ORDER BY price ASC';

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error('getRooms error:', err.message);
    res.status(500).json({ message: 'Server error fetching rooms.' });
  }
};

// GET /api/rooms/:id
exports.getRoomById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM rooms WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Room not found.' });
    res.json(rows[0]);
  } catch (err) {
    console.error('getRoomById error:', err.message);
    res.status(500).json({ message: 'Server error fetching room.' });
  }
};

// POST /api/rooms/:id/book  (requires auth)
exports.bookRoom = async (req, res) => {
  try {
    const roomId = req.params.id;
    const { checkIn, checkOut, guests } = req.body;

    const [roomRows] = await pool.query('SELECT * FROM rooms WHERE id = ?', [roomId]);
    if (roomRows.length === 0) return res.status(404).json({ message: 'Room not found.' });

    const room = roomRows[0];
    const nights = checkIn && checkOut
      ? Math.max(1, Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)))
      : 1;
    const totalPrice = Number(room.price) * nights;

    const [result] = await pool.query(
      `INSERT INTO bookings (user_id, booking_type, room_id, check_in, check_out, guests, total_price)
       VALUES (?, 'room', ?, ?, ?, ?, ?)`,
      [req.user.id, roomId, checkIn || null, checkOut || null, guests || 1, totalPrice]
    );

    res.status(201).json({
      message: 'Room booked successfully.',
      bookingId: result.insertId,
      totalPrice
    });
  } catch (err) {
    console.error('bookRoom error:', err.message);
    res.status(500).json({ message: 'Server error creating booking.' });
  }
};
