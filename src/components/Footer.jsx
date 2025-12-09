import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-logo">Midnight Savory</div>
                <p className="footer-address">
                    123 Gourmet Avenue, Culinary District, NY 10012<br />
                    (212) 555-0199 | info@midnightsavory.com
                </p>
                <div className="footer-socials">
                    <a href="#">Instagram</a>
                    <a href="#">Facebook</a>
                    <a href="#">Twitter</a>
                </div>
                <p className="footer-copyright">
                    © {new Date().getFullYear()} Midnight Savory. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
