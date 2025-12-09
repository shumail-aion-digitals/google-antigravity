import React, { useState } from 'react';
import './ReservationModal.css';

const ReservationModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const [booking, setBooking] = useState({
        name: '',
        date: '',
        time: '',
        guests: '2'
    });

    const handleChange = (e) => {
        setBooking({ ...booking, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setTimeout(() => {
            alert(`Table reserved for ${booking.name} on ${booking.date} at ${booking.time} for ${booking.guests} guests.`);
            onClose();
        }, 500);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="modal-close" onClick={onClose}>&times;</button>
                <h2 className="modal-title">Book a <span className="text-accent">Table</span></h2>
                <form onSubmit={handleSubmit} className="reservation-form">
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" name="name" required onChange={handleChange} />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Date</label>
                            <input type="date" name="date" required onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Time</label>
                            <input type="time" name="time" required onChange={handleChange} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Guests</label>
                        <select name="guests" value={booking.guests} onChange={handleChange}>
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                                <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                            ))}
                            <option value="9+">9+ (Contact Us)</option>
                        </select>
                    </div>
                    <button type="submit" className="button-primary full-width">Confirm Reservation</button>
                </form>
            </div>
        </div>
    );
};

export default ReservationModal;
