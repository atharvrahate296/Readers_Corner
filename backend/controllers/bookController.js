const Book = require('../models/Book');

const getBooks = async (req, res) => {
    try {
        const { category } = req.query;
        let query = {};
        if (category) {
            query.category = category;
        }
        const books = await Book.find(query);
        res.json(books);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const searchBooks = async (req, res) => {
    try {
        const { keyword, category } = req.query;

        if (!keyword && !category) {
            return res.status(400).json({ message: 'Please provide a search keyword or category' });
        }

        let query = {};
        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: 'i' } },
                { author: { $regex: keyword, $options: 'i' } }
            ];
        }
        if (category) {
            query.category = category;
        }

        const books = await Book.find(query);

        res.json(books);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getBooks,
    searchBooks,
    getBookById
};
