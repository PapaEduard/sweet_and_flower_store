import React, { useState } from 'react';
import '../styles/SearchBox.css';

const SearchBox = ({ onSearch }) => {
    const [query, setQuery] = useState("");

    const handleSearch = (event) => {
        setQuery(event.target.value);
        onSearch(event.target.value);
    };

    return (
        <div className="search-box">
            <input
                type="text"
                placeholder="Search for products..."
                value={query}
                onChange={handleSearch}
            />
        </div>
    );
};

export default SearchBox;