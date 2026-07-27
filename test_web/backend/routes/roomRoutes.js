const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');
const requireAuth = require('../middleware/auth');

router.get('/', roomController.getRooms);
router.get('/:id', roomController.getRoomById);
router.post('/:id/book', requireAuth, roomController.bookRoom);

module.exports = router;
