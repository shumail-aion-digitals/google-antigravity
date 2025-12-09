import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-background"></div>
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">Taste the <span className="text-accent">Extraordinary</span></h1>
                <p className="hero-subtitle">Experience a symphony of flavors in a setting of timeless elegance.</p>
                <div className="hero-buttons">
                    <a href="#reservations" className="button-primary">Book a Table</a>
                    <a href="#menu" className="button-secondary">View Menu</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
