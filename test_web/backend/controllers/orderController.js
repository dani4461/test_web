const { pool } = require('../config/db');
const { getFullCart } = require('./cartController');

// POST /api/orders/checkout  (requires auth)
// Converts the user's current cart into an order, then clears the cart.
exports.checkout = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const cart = await getFullCart(req.user.id);
    if (cart.items.length === 0) {
      connection.release();
      return res.status(400).json({ message: 'Your cart is empty.' });
    }

    await connection.beginTransaction();

    const [orderResult] = await connection.query(
      'INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, ?)',
      [req.user.id, cart.total, 'confirmed']
    );
    const orderId = orderResult.insertId;

    for (const item of cart.items) {
      await connection.query(
        `INSERT INTO order_items (order_id, item_type, item_id, name, price, quantity)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, item.itemType, item.itemId, item.name, item.price, item.quantity]
      );
    }

    await connection.query('DELETE FROM cart_items WHERE user_id = ?', [req.user.id]);

    await connection.commit();
    connection.release();

    res.status(201).json({
      message: 'Order placed successfully.',
      orderId,
      total: cart.total,
      items: cart.items
    });
  } catch (err) {
    await connection.rollback();
    connection.release();
    console.error('checkout error:', err.message);
    res.status(500).json({ message: 'Server error placing order.' });
  }
};

// GET /api/orders  (requires auth) - order history for logged-in user
exports.getMyOrders = async (req, res) => {
  try {
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    for (const order of orders) {
      const [items] = await pool.query('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
      order.items = items;
    }

    res.json(orders);
  } catch (err) {
    console.error('getMyOrders error:', err.message);
    res.status(500).json({ message: 'Server error fetching orders.' });
  }
};

// GET /api/orders/bookings  (requires auth) - hotel/room booking history
exports.getMyBookings = async (req, res) => {
  try {
    const [bookings] = await pool.query(
      `SELECT b.*, h.name AS hotel_name, r.name AS room_name
       FROM bookings b
       LEFT JOIN hotels h ON b.hotel_id = h.id
       LEFT JOIN rooms r ON b.room_id = r.id
       WHERE b.user_id = ?
       ORDER BY b.created_at DESC`,
      [req.user.id]
    );
    res.json(bookings);
  } catch (err) {
    console.error('getMyBookings error:', err.message);
    res.status(500).json({ message: 'Server error fetching bookings.' });
  }
};
