const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotelController');
const requireAuth = require('../middleware/auth');

router.get('/', hotelController.getHotels);
router.get('/:id', hotelController.getHotelById);
router.post('/:id/book', requireAuth, hotelController.bookHotel);

module.exports = router;
