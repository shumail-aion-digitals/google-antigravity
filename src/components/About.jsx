import React from 'react';
import './PageStyles.css';

const About = () => {
    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Our <span className="text-accent">Story</span></h1>
            </div>
            <div className="page-content">
                <div className="content-block">
                    <h2>A Culinary Journey</h2>
                    <p>
                        Founded in 2024, Midnight Savory was born from a passion for blending traditional techniques with modern innovation.
                        Our executive chef, Elena Rossi, traveled the globe for a decade, gathering flavors and inspiration from the bustling street markets of Bangkok to the Michelin-starred kitchens of Paris.
                    </p>
                    <p>
                        We believe that dining is not just about sustenance, but about emotion. Every dish we serve is designed to evoke a memory, a feeling, or a dream.
                    </p>
                </div>

                <div className="content-block">
                    <h2>Our Philosophy</h2>
                    <p>
                        <strong>Sustainability:</strong> We source 90% of our ingredients from local farms within a 50-mile radius.
                    </p>
                    <p>
                        <strong>Excellence:</strong> We make everything from scratch, from our sourdough bread to our fermented sauces.
                    </p>
                    <p>
                        <strong>Hospitality:</strong> When you step through our doors, you are family.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
