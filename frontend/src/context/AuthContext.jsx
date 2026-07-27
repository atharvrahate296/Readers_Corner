import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cartCount, setCartCount] = useState(0);

    const fetchCartCount = async () => {
        try {
            const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/cart`);
            setCartCount(Array.isArray(data) ? data.length : 0);
        } catch (error) {
            console.error('Failed to fetch cart count', error);
            setCartCount(0);
        }
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            axios.defaults.headers.common['Authorization'] = `Bearer ${parsedUser.token}`;
            fetchCartCount();
        }
        setLoading(false);
    }, []);

    const login = async (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        axios.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
        await fetchCartCount();
    };

    const logout = () => {
        setUser(null);
        setCartCount(0);
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];
    };

    if (loading) return <div>Loading...</div>;

    return (
        <AuthContext.Provider value={{ user, login, logout, cartCount, fetchCartCount }}>
            {children}
        </AuthContext.Provider>
    );
};
