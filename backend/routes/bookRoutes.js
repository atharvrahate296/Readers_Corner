const express = require('express');
const { getBooks, searchBooks, getBookById } = require('../controllers/bookController');

const router = express.Router();

router.get('/', getBooks);
router.get('/search', searchBooks);
router.get('/:id', getBookById);

module.exports = router;
