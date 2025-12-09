import React, { useState } from 'react';
import './PageStyles.css';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent! We will get back to you shortly.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Contact <span className="text-accent">Us</span></h1>
            </div>
            <div className="page-content contact-layout">
                <div className="contact-info">
                    <div className="info-item">
                        <h3>Visit Us</h3>
                        <p>123 Gourmet Avenue<br />Culinary District, NY 10012</p>
                    </div>
                    <div className="info-item">
                        <h3>Hours</h3>
                        <p>Mon-Sun: 5:00 PM - 11:00 PM<br />Happy Hour: 5:00 PM - 7:00 PM</p>
                    </div>
                    <div className="info-item">
                        <h3>Get in Touch</h3>
                        <p>(212) 555-0199<br />info@midnightsavory.com</p>
                    </div>
                </div>

                <div className="contact-form-container">
                    <form onSubmit={handleSubmit} className="contact-form">
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                name="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="button-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
