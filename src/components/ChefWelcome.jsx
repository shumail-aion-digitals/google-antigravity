import React from 'react';
import './ChefWelcome.css';

const ChefWelcome = () => {
    return (
        <section className="chef-welcome">
            <div className="container chef-layout">
                <div className="chef-image-container">
                    {/* Using hero image as placeholder for now since generation failed */}
                    <div className="chef-image-placeholder">
                        <img src="/hero.png" alt="Executive Chef Elena Rossi" className="chef-image" />
                    </div>
                </div>
                <div className="chef-content">
                    <h2 className="section-title text-left">The Art of <span className="text-accent">Flavor</span></h2>
                    <p className="chef-quote">"Cooking is not just about ingredients; it's about storytelling. Each dish on our menu is a chapter of my life, written in spices and served with love."</p>
                    <p className="chef-bio">
                        Executive Chef <strong>Elena Rossi</strong> brings over 15 years of culinary excellence to Midnight Savory.
                        Her philosophy marries the rustic charm of Italian tradition with the bold precision of modern gastronomy.
                    </p>
                    <div className="chef-signature">Elena Rossi</div>
                </div>
            </div>
        </section>
    );
};

export default ChefWelcome;
