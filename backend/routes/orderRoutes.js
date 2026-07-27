const express = require('express');
const { createOrder, getOrderById, getReceipt } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/:id', protect, getOrderById);
router.get('/:id/receipt', protect, getReceipt);

module.exports = router;
