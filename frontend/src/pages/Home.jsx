import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';

const Home = () => {
    const [featuredBooks, setFeaturedBooks] = useState([]);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/books`);
                // Get just a few books for featured
                setFeaturedBooks(data.slice(0, 5));
            } catch (error) {
                console.error(error);
            }
        };

        fetchBooks();
    }, []);

    return (
        <div>
            <div style={{ textAlign: 'center', margin: '40px 0' }}>
                <h1>Welcome to Readers's Corner</h1>
                <p>Find your favorite books here!</p>
            </div>

            <h2>Featured Books</h2>
            <div className="book-grid">
                {featuredBooks.map(book => (
                    <BookCard key={book.id} book={book} />
                ))}
            </div>
        </div>
    );
};

export default Home;
