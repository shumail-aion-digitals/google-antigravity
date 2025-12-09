import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            text: "The best dining experience of my life. The truffle risotto was simply divine.",
            author: "James M.",
            rating: 5
        },
        {
            id: 2,
            text: "Exceptional service and an atmosphere that transports you to another world.",
            author: "Sarah L.",
            rating: 5
        },
        {
            id: 3,
            text: "A hidden gem. Perfectly balanced flavors and a stunning wine list.",
            author: "Michael R.",
            rating: 5
        }
    ];

    return (
        <section className="testimonials">
            <div className="container">
                <h2 className="section-title">Guest <span className="text-accent">Stories</span></h2>
                <div className="testimonials-grid">
                    {reviews.map(review => (
                        <div key={review.id} className="testimonial-card">
                            <div className="stars">{"★".repeat(review.rating)}</div>
                            <p className="testimonial-text">"{review.text}"</p>
                            <p className="testimonial-author">- {review.author}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
