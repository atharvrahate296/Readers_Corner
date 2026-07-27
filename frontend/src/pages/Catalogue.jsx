import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';

const Catalogue = () => {
    const [books, setBooks] = useState([]);
    const [searchKeyword, setSearchKeyword] = useState('');

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/books');
            setBooks(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchKeyword.trim()) {
            return fetchBooks();
        }

        try {
            const { data } = await axios.get(`http://localhost:5000/api/books/search?keyword=${encodeURIComponent(searchKeyword.trim())}`);
            setBooks(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleClear = () => {
        setSearchKeyword('');
        fetchBooks();
    };

    return (
        <div className="page-section">
            <div className="catalogue-header">
                <h2>Catalogue</h2>
                <span className="result-count">{books.length} books available</span>
            </div>

            <form className="search-form" onSubmit={handleSearch}>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search by title or author..."
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                />
                <button className="btn btn-search" type="submit">Search</button>
                <button className="btn btn-secondary" type="button" onClick={handleClear}>Clear</button>
            </form>

            <div className="book-grid">
                {books.length > 0 ? (
                    books.map(book => (
                        <BookCard key={book._id || book.id} book={book} />
                    ))
                ) : (
                    <div className="empty-state">No books found for "{searchKeyword}".</div>
                )}
            </div>
        </div>
    );
};

export default Catalogue;
