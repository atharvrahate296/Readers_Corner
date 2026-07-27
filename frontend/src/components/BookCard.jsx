import React, { useContext, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const BookCard = ({ book }) => {
    const { user, fetchCartCount } = useContext(AuthContext);
    const [message, setMessage] = useState({ text: '', type: '' });

    const handleAddToCart = async () => {
        if (!user) {
            setMessage({ text: 'Please login to add items to cart', type: 'error' });
            return;
        }

        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/api/cart`, {
                book_id: book._id,
                quantity: 1
            });
            setMessage({ text: 'Book added to cart!', type: 'success' });
            if (fetchCartCount) {
                await fetchCartCount();
            }
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        } catch (error) {
            console.error(error);
            setMessage({ text: error.response?.data?.message || 'Failed to add to cart', type: 'error' });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        }
    };

    return (
        <div className={`book-card ${book.stock <= 0 ? 'out-of-stock' : ''}`}>
            <img src={book.image || 'https://via.placeholder.com/300x240?text=Book+Cover'} alt={book.title} className="book-image" />
            <div className="book-title">{book.title}</div>
            <div className="book-author">By {book.author}</div>
            <div className="book-category">{book.category}</div>
            <div className="book-price">₹{book.price}</div>
            <div className="book-stock">Stock: {book.stock}</div>

            {message.text && (
                <div className={`book-message ${message.type}`}>{message.text}</div>
            )}

            <button className="btn btn-primary" onClick={handleAddToCart} disabled={book.stock <= 0}>
                {book.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
        </div>
    );
};

export default BookCard;
