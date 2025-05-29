import React from 'react';
import '../styles/Cart.css';

const Cart = ({ cartItems, removeFromCart }) => {
    return (
        <div className="cart-container">
            <h2>🛒 Basket</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <ul>
                    {cartItems.map(item => (
                        <li key={item.id}>
                            {item.name} - {item.price} $
                            <button onClick={() => removeFromCart(item.id)}>❌ Delete</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Cart;