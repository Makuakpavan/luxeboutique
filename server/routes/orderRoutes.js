const express = require('express');
const { placeOrder, getOrders } = require('../controllers/orderController');
const { authenticateToken } = require('../middleware/authMiddleware');
const router = express.Router();

// Order routes require auth
router.use(authenticateToken);

router.post('/', placeOrder);
router.get('/', getOrders);

module.exports = router;
