import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RegisterButton.css';

const RegisterButton = () => {
    const navigate = useNavigate();

    return (
        <button className="register-btn" onClick={() => navigate('/register')}>
            Registration
        </button>
    );
};

export default RegisterButton;