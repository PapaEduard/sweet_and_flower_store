// src/components/Catalog.js
import React, { useState } from 'react';
import '../styles/Catalog.css';
import SearchBox from './SearchBox';


const Catalog = ({ addToCart }) => {
    const [products, setProducts] = useState([
        { id: 1, name: "Napoleon cake", price: 100 },
        { id: 2, name: "Roses", price: 30 },
        { id: 3, name: "Chocolates", price: 25 },
        { id: 4, name: "flowers", price: 15 },
        { id: 5, name: "Unique bouquets", price: 20 },
        { id: 6, name: "Macarons", price: 10 },
        { id: 7, name: "Lavender", price: 18 },
        { id: 8, name: "Cheesecake", price: 40 },
        { id: 9, name: "Orchids", price: 50 },
        { id: 10, name: "Fruit basket", price: 60 },
        { id: 11, name: "Truffles", price: 22 },
        { id: 12, name: "Tulips", price: 35 },
        { id: 13, name: "Cupcakes", price: 12 },
        { id: 14, name: "Sunflowers", price: 27 },
        { id: 15, name: "Eclairs", price: 15 }

    ]);
    const [filteredProducts, setFilteredProducts] = useState(products);

    const handleSearch = (query) => {
        const filtered = products.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredProducts(filtered);
    };

    return (
        <div className="catalog-container">
            <SearchBox onSearch={handleSearch} />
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



