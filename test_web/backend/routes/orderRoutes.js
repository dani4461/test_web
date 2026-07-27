const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const requireAuth = require('../middleware/auth');

router.use(requireAuth); // all order routes require login

router.post('/checkout', orderController.checkout);
router.get('/', orderController.getMyOrders);
router.get('/bookings', orderController.getMyBookings);

module.exports = router;
