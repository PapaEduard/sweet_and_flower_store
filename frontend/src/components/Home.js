import React from 'react';
import '../styles/Home.css';
import { useNavigate } from 'react-router-dom';
import background from '../images/background.jpg';
import flowers1 from '../images/flowers_1.jpg';
import sweets1 from '../images/sweets_1.jpg';
import decor1 from '../images/decor_1.jpg';
import napoleon from '../images/napoleon_tort.jpg';
import RegisterButton from '../components/RegisterButton';



const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <header className="hero-section">
                <img src={background} alt="Sweet & Flower Store" className="logo" />
                <h1>Sweet & Flower Store</h1>
                <p>The most beautiful bouquets and delicious sweets – give joy!</p>
                <button className="catalog-btn" onClick={() => navigate('/catalog')}>View catalog</button>
                <RegisterButton /> {/* Кнопка для регистрации */}
            </header>

            <section className="features">
                <div className="feature-item">
                    <h2>🌸 Unique bouquets</h2>
                    <p>We create compositions for any occasion.</p>
                </div>
                <div className="feature-item">
                    <h2>🍫 Author`s sweets</h2>
                    <p>Handmade, unusual tastes and exclusive recipes.</p>
                </div>
                <div className="feature-item">
                    <h2>🎉 Event decoration</h2>
                    <p>We decorate weddings, birthdays and corporate events.</p>
                </div>
                <div className="feature-item">
                    <h2>🎂 European Cakes and Pastries</h2>
                    <p>We bake cakes and make pastries in European and Eastern traditions.</p>
                </div>
            </section>

            <section className="gallery">
                <h2>🌟 Our Collection</h2>
                <div className="gallery-container">
                    <img src={flowers1} alt="Bouquets" className="gallery-img" />
                    <img src={sweets1} alt="Sweets" className="gallery-img" />
                    <img src={decor1} alt="Event decoration" className="gallery-img" />
                    <img src={napoleon} alt="European Cakes" className="gallery-img" />
                </div>
            </section>

            <section className="about">
                <h2>About Us</h2>
                <p>Welcome to Sweet & Flower Store! We create unique bouquets and sweets, bringing joy to everyone.</p>

                <div className="contact-info">
                    <h3>Contact us</h3>
                    <p>📧 Email: yourstore@email.com</p>
                    <p>📞 Telephone: +1 234 567 890</p>
                    <div className="social-links">
                        <a href="https://facebook.com" target="_blank">Facebook</a>
                        <a href="https://instagram.com" target="_blank">Instagram</a>
                        <a href="https://youtube.com" target="_blank">YouTube</a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;