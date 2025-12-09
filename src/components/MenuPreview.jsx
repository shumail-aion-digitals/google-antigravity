import React from 'react';
import './MenuPreview.css';

const MenuPreview = () => {
    const dishes = [
        {
            id: 1,
            name: "Truffle Risotto",
            description: "Arborio rice, black truffle, parmesan crisp, gold leaf.",
            price: "$34"
        },
        {
            id: 2,
            name: "Pan-Seared Scallops",
            description: "Cauliflower purée, crispy pancetta, saffron foam.",
            price: "$42"
        },
        {
            id: 3,
            name: "Wagyu Beef Tartare",
            description: "Quail egg, capers, toasted brioche, truffle oil.",
            price: "$38"
        }
    ];

    return (
        <section id="menu" className="menu-preview">
            <div className="container">
                <h2 className="section-title">Signature <span className="text-accent">Creations</span></h2>
                <p className="section-subtitle">A curated selection of our chef's masterpieces.</p>

                <div className="menu-grid">
                    {dishes.map(dish => (
                        <div key={dish.id} className="menu-card">
                            <div className="menu-card-content">
                                <h3 className="dish-name">{dish.name}</h3>
                                <p className="dish-description">{dish.description}</p>
                                <span className="dish-price">{dish.price}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="menu-cta">
                    <a href="#" className="button-primary">View Full Menu</a>
                </div>
            </div>
        </section>
    );
};

export default MenuPreview;
