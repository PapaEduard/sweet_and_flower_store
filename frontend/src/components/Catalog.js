// src/components/Catalog.js
import React, { useState, useEffect } from 'react';
import '../styles/Catalog.css';
import { getProducts } from '../api';
import SearchBox from './SearchBox';


const Catalog = ({ addToCart }) => {
    const [products, setProducts] = useState([]);
    const [query, setQuery] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        let active = true;
        getProducts().then(data => { if (active) setProducts(data); })
            .catch(() => { if (active) setError('Unable to load products.'); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, []);
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()));
    const handleSearch = setQuery;

    return (
        <div className="catalog-container">
            <SearchBox onSearch={handleSearch} />
            {loading && <p>Loading products...</p>}
            {error && <p role="alert">{error}</p>}
            <div className="product-list">
                {filteredProducts.map(product => (
                    <div key={product.id} className="product-card">
                        <h3>{product.name}</h3>
                        <p>{product.price} $</p>
                        <button onClick={() => addToCart(product)}>
                            🛒 Add to cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Catalog;



