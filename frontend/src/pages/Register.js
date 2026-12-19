import React, { useState } from 'react';
import { registerUser } from '../api';
import '../styles/Register.css';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    });

    const [message, setMessage] = useState('');
    const [pending, setPending] = useState(false);
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setPending(true);
        setMessage('');
        try {
            await registerUser(formData);
            setMessage('Registration successful.');
            e.target.reset();
            setFormData({ username: '', email: '', password: '' });
        } catch (error) {
            setMessage(error.response?.data?.error || 'Registration failed. Please try again.');
        } finally { setPending(false); }
    };

    return (
        <div className="register-container">
            <h2>Registration</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="username" placeholder="Name" onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
                <button type="submit" disabled={pending}>Register</button>
                <p role="status">{message}</p>
            </form>
        </div>
    );
};

export default Register;