import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/cart`);
            setCartItems(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const updateQuantity = async (id, newQuantity) => {
        if (newQuantity < 1) return;
        try {
            await axios.put(`${import.meta.env.VITE_API_URL}/api/cart/${id}`, { quantity: newQuantity });
            fetchCart();
        } catch (error) {
            console.error(error);
        }
    };

    const removeItem = async (id) => {
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/api/cart/${id}`);
            fetchCart();
        } catch (error) {
            console.error(error);
        }
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    if (loading) return <div className="loading-state">Loading cart...</div>;

    return (
        <div className="page-section cart-page">
            <div className="section-header">
                <div>
                    <h2>Your Shopping Cart</h2>
                    <p className="muted-text">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} added</p>
                </div>
                <button className="btn btn-secondary" onClick={() => navigate('/catalogue')}>Continue Shopping</button>
            </div>

            {cartItems.length === 0 ? (
                <div className="empty-cart-card">
                    <h3>Your cart is empty</h3>
                    <p>Add books from the catalogue to see them here.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/catalogue')}>Browse Books</button>
                </div>
            ) : (
                <div className="cart-grid">
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div className="cart-item" key={item.cart_id}>
                                <img
                                    src={item.image || 'https://via.placeholder.com/140x180?text=Book'}
                                    alt={item.title}
                                    className="cart-item-image"
                                />
                                <div className="cart-item-details">
                                    <h3>{item.title}</h3>
                                    <p className="cart-item-meta">Price: ₹{item.price}</p>
                                    <p className="cart-item-meta">Available stock: {item.stock || 'N/A'}</p>
                                    <div className="quantity-control">
                                        <button className="qty-btn" onClick={() => updateQuantity(item.cart_id, item.quantity - 1)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button className="qty-btn" onClick={() => updateQuantity(item.cart_id, item.quantity + 1)}>+</button>
                                    </div>
                                </div>
                                <div className="cart-item-actions">
                                    <div className="item-total">₹{item.price * item.quantity}</div>
                                    <button className="btn btn-danger btn-sm" onClick={() => removeItem(item.cart_id)}>Remove</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <aside className="cart-summary card-panel">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Items ({cartItems.length})</span>
                            <strong>₹{calculateTotal()}</strong>
                        </div>
                        <div className="summary-note">Shipping and taxes calculated at checkout.</div>
                        <button className="btn btn-primary btn-full" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
                    </aside>
                </div>
            )}
        </div>
    );
};

export default Cart;
