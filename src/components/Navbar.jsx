import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ReservationModal from './ReservationModal';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);

    const isActive = (path) => location.pathname === path ? 'active button-secondary' : '';

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="navbar-container">
                    <div className="navbar-logo">
                        <Link to="/">Midnight Savory</Link>
                    </div>
                    <ul className="navbar-menu">
                        <li className="navbar-item"><Link to="/" className="navbar-link">Home</Link></li>
                        <li className="navbar-item"><Link to="/about" className="navbar-link">About</Link></li>
                        <li className="navbar-item"><Link to="/contact" className="navbar-link">Contact</Link></li>
                        <li className="navbar-item">
                            <button className="navbar-link button-primary" onClick={() => setIsModalOpen(true)}>Book a Table</button>
                        </li>
                    </ul>
                </div>
            </nav>
            <ReservationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
};

export default Navbar;
