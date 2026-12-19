// src/App.js
import './App.css';
import React, { useState, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Catalog from './components/Catalog';
import Register from './pages/Register';
import Cart from './pages/Cart';
import './styles/Navbar.css';


function App() {
    const [cartItems, setCartItems] = useState([]);
    const nextCartItemId = useRef(0);

    const addToCart = (product) => {
        const cartItem = { ...product, cartItemId: nextCartItemId.current++ };
        setCartItems(items => [...items, cartItem]);
    };

    const removeFromCart = (cartItemId) => {
        setCartItems(items => items.filter(item => item.cartItemId !== cartItemId));
    };

    return (
        <Router>
            {/* Навигация, которая видна на всех страницах */}
            <nav className="navbar">
                <Link to="/">Home</Link>
                <Link to="/catalog">Catalog</Link>
                <Link to="/register">Register</Link>
                <Link to="/cart">Cart ({cartItems.length})</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home addToCart={addToCart} />} />
                <Route path="/catalog" element={<Catalog addToCart={addToCart} />} />
                <Route path="/register" element={<Register />} />
                <Route path="/cart" element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />} />
            </Routes>
        </Router>
    );
}

export default App;