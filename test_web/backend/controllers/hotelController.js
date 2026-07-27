const { pool } = require('../config/db');

// GET /api/hotels?destination=&guests=&minPrice=&maxPrice=
exports.getHotels = async (req, res) => {
  try {
    const { destination, minPrice, maxPrice } = req.query;
    let sql = 'SELECT * FROM hotels WHERE 1=1';
    const params = [];

    if (destination) {
      sql += ' AND location LIKE ?';
      params.push(`%${destination}%`);
    }
    if (minPrice) {
      sql += ' AND price >= ?';
      params.push(Number(minPrice));
    }
    if (maxPrice) {
      sql += ' AND price <= ?';
      params.push(Number(maxPrice));
    }
    sql += ' ORDER BY rating DESC';

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error('getHotels error:', err.message);
    res.status(500).json({ message: 'Server error fetching hotels.' });
  }
};

// GET /api/hotels/:id
exports.getHotelById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM hotels WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Hotel not found.' });
    res.json(rows[0]);
  } catch (err) {
    console.error('getHotelById error:', err.message);
    res.status(500).json({ message: 'Server error fetching hotel.' });
  }
};

// POST /api/hotels/:id/book  (requires auth)
exports.bookHotel = async (req, res) => {
  try {
    const hotelId = req.params.id;
    const { checkIn, checkOut, guests, rooms } = req.body;

    const [hotelRows] = await pool.query('SELECT * FROM hotels WHERE id = ?', [hotelId]);
    if (hotelRows.length === 0) return res.status(404).json({ message: 'Hotel not found.' });

    const hotel = hotelRows[0];
    const nights = checkIn && checkOut
      ? Math.max(1, Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)))
      : 1;
    const totalPrice = Number(hotel.price) * nights * (Number(rooms) || 1);

    const [result] = await pool.query(
      `INSERT INTO bookings (user_id, booking_type, hotel_id, check_in, check_out, guests, rooms_count, total_price)
       VALUES (?, 'hotel', ?, ?, ?, ?, ?, ?)`,
      [req.user.id, hotelId, checkIn || null, checkOut || null, guests || 1, rooms || 1, totalPrice]
    );

    res.status(201).json({
      message: 'Hotel booked successfully.',
      bookingId: result.insertId,
      totalPrice
    });
  } catch (err) {
    console.error('bookHotel error:', err.message);
    res.status(500).json({ message: 'Server error creating booking.' });
  }
};
