const express = require('express');
const { addToCart, getCart, updateCartItem, deleteCartItem } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .post(protect, addToCart)
    .get(protect, getCart);

router.route('/:id')
    .put(protect, updateCartItem)
    .delete(protect, deleteCartItem);

module.exports = router;
