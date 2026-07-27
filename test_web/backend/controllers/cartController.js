const { pool } = require('../config/db');

// Helper: fetch full cart with item details (name/price) joined from food_items/drinks
async function getFullCart(userId) {
  const [cartRows] = await pool.query('SELECT * FROM cart_items WHERE user_id = ?', [userId]);

  const items = [];
  for (const row of cartRows) {
    const table = row.item_type === 'food' ? 'food_items' : 'drinks';
    const [itemRows] = await pool.query(`SELECT * FROM ${table} WHERE id = ?`, [row.item_id]);
    if (itemRows.length > 0) {
      items.push({
        cartItemId: row.id,
        itemType: row.item_type,
        itemId: row.item_id,
        name: itemRows[0].name,
        price: Number(itemRows[0].price),
        quantity: row.quantity,
        subtotal: Number(itemRows[0].price) * row.quantity
      });
    }
  }
  const total = items.reduce((sum, i) => sum + i.subtotal, 0);
  return { items, total };
}

// GET /api/cart  (requires auth)
exports.getCart = async (req, res) => {
  try {
    const cart = await getFullCart(req.user.id);
    res.json(cart);
  } catch (err) {
    console.error('getCart error:', err.message);
    res.status(500).json({ message: 'Server error fetching cart.' });
  }
};

// POST /api/cart  { itemType: 'food'|'drink', itemId, quantity }  (requires auth)
exports.addToCart = async (req, res) => {
  try {
    const { itemType, itemId, quantity } = req.body;
    if (!['food', 'drink'].includes(itemType) || !itemId) {
      return res.status(400).json({ message: 'itemType (food|drink) and itemId are required.' });
    }
    const qty = Number(quantity) > 0 ? Number(quantity) : 1;

    await pool.query(
      `INSERT INTO cart_items (user_id, item_type, item_id, quantity)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
      [req.user.id, itemType, itemId, qty]
    );

    const cart = await getFullCart(req.user.id);
    res.status(201).json({ message: 'Item added to cart.', cart });
  } catch (err) {
    console.error('addToCart error:', err.message);
    res.status(500).json({ message: 'Server error adding to cart.' });
  }
};

// PUT /api/cart/:cartItemId  { quantity }  (requires auth)
exports.updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: 'quantity must be at least 1.' });
    }
    await pool.query(
      'UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?',
      [quantity, req.params.cartItemId, req.user.id]
    );
    const cart = await getFullCart(req.user.id);
    res.json({ message: 'Cart item updated.', cart });
  } catch (err) {
    console.error('updateCartItem error:', err.message);
    res.status(500).json({ message: 'Server error updating cart item.' });
  }
};

// DELETE /api/cart/:cartItemId  (requires auth)
exports.removeCartItem = async (req, res) => {
  try {
    await pool.query('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [req.params.cartItemId, req.user.id]);
    const cart = await getFullCart(req.user.id);
    res.json({ message: 'Item removed from cart.', cart });
  } catch (err) {
    console.error('removeCartItem error:', err.message);
    res.status(500).json({ message: 'Server error removing cart item.' });
  }
};

// DELETE /api/cart  (requires auth) - clear entire cart
exports.clearCart = async (req, res) => {
  try {
    await pool.query('DELETE FROM cart_items WHERE user_id = ?', [req.user.id]);
    res.json({ message: 'Cart cleared.', cart: { items: [], total: 0 } });
  } catch (err) {
    console.error('clearCart error:', err.message);
    res.status(500).json({ message: 'Server error clearing cart.' });
  }
};

exports.getFullCart = getFullCart;
