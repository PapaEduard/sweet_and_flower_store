// src/pages/Cart.js
import React from 'react';
import '../styles/Cart.css';

const Cart = ({ cartItems, removeFromCart }) => {
    return (
        <div className="cart-page">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <ul>
                    {cartItems.map(item => (
                        <li key={item.cartItemId}>
                            {item.name} - {item.price} $
                            <button onClick={() => removeFromCart(item.cartItemId)}>Remove</button>
                        </li>
                    ))}
                </ul>
            )}
            {/* Можно добавить кнопку для возврата на предыдущую страницу */}
            <button onClick={() => window.history.back()}>Back</button>
        </div>
    );
};

export default Cart;