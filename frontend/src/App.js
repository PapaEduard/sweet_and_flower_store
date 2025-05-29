// src/App.js
import './App.css';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Catalog from './components/Catalog';
import Register from './pages/Register';
import Cart from './pages/Cart';
import './styles/Navbar.css';


function App() {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems([...cartItems, product]);
    };

    const removeFromCart = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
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