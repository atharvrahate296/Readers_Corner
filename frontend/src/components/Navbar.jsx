import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout, cartCount } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">Readers's Corner</Link>
            </div>

            <div className="navbar-right">
                <div className="navbar-links">
                    <Link className="nav-link" to="/">Home</Link>
                    <Link className="nav-link" to="/catalogue">Catalogue</Link>
                    {user && (
                        <Link className="nav-link cart-link" to="/cart">
                            Cart
                            <span className="cart-badge">{cartCount}</span>
                        </Link>
                    )}
                </div>

                {user ? (
                    <div className="user-actions">
                        <span className="welcome-text">Hi, {user.fullname}</span>
                        <button onClick={handleLogout} className="btn btn-logout">
                            <span className="logout-icon" aria-hidden="true">⎋</span>
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="auth-links">
                        <Link className="nav-link" to="/login">Login</Link>
                        <Link className="nav-link" to="/register">Register</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
