import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';

const Catalogue = () => {
    const [books, setBooks] = useState([]);
    const [allCategories, setAllCategories] = useState([]);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');

    // Fetch initial books to get all categories (and show all books)
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/books`);
                setBooks(data);
                // Extract unique categories
                const categories = [...new Set(data.map(book => book.category).filter(Boolean))];
                setAllCategories(categories);
            } catch (error) {
                console.error(error);
            }
        };
        fetchInitialData();
    }, []);

    const fetchFilteredBooks = async (keyword, category) => {
        try {
            let url = `${import.meta.env.VITE_API_URL}/api/books`;
            if (keyword || category) {
                url = `${import.meta.env.VITE_API_URL}/api/books/search?`;
                const params = new URLSearchParams();
                if (keyword) params.append('keyword', keyword.trim());
                if (category) params.append('category', category);
                url += params.toString();
            }
            const { data } = await axios.get(url);
            setBooks(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSearch = (e) => {
        if(e) e.preventDefault();
        fetchFilteredBooks(searchKeyword, selectedCategory);
    };

    const handleClear = () => {
        setSearchKeyword('');
        setSelectedCategory('');
        fetchFilteredBooks('', '');
    };

    const handleCategorySelect = (category) => {
        const newCategory = selectedCategory === category ? '' : category;
        setSelectedCategory(newCategory);
        fetchFilteredBooks(searchKeyword, newCategory);
    };

    return (
        <div className="page-section catalogue-page">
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

            {allCategories.length > 0 && (
                <div className="category-bar">
                    <button 
                        className={`category-pill ${selectedCategory === '' ? 'active' : ''}`}
                        onClick={() => handleCategorySelect('')}
                    >
                        All
                    </button>
                    {allCategories.map(cat => (
                        <button 
                            key={cat} 
                            className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                            onClick={() => handleCategorySelect(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            )}

            <div className="book-grid">
                {books.length > 0 ? (
                    books.map(book => (
                        <BookCard key={book._id || book.id} book={book} />
                    ))
                ) : (
                    <div className="empty-state">No books found matching your criteria.</div>
                )}
            </div>
        </div>
    );
};

export default Catalogue;
