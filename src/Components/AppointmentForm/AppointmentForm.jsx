import React, { useState } from 'react';

// Time slots patients can choose from
const TIME_SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

// Today's date in YYYY-MM-DD format, used as the earliest date
const today = () => new Date().toISOString().split('T')[0];

// Form displayed after clicking Book Appointment on a doctor card
const AppointmentForm = ({ doctorName, doctorSpeciality, onSubmit }) => {
    const [name, setName] = useState(sessionStorage.getItem('name') || '');
    const [phoneNumber, setPhoneNumber] = useState(sessionStorage.getItem('phone') || '');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [errors, setErrors] = useState({});

    // Check that every field is filled in correctly
    const validate = () => {
        const fieldErrors = {};
        if (name.trim().length < 2) fieldErrors.name = 'Enter the patient name.';
        if (!/^\d{10}$/.test(phoneNumber)) fieldErrors.phoneNumber = 'Phone number must be exactly 10 digits.';
        if (!date) fieldErrors.date = 'Choose a date for the appointment.';
        else if (date < today()) fieldErrors.date = 'Choose today or a future date.';
        if (!time) fieldErrors.time = 'Choose a time slot.';
        return fieldErrors;
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const fieldErrors = validate();
        setErrors(fieldErrors);
        if (Object.keys(fieldErrors).length > 0) return;
        onSubmit({ name, phoneNumber, date, time, doctorName, doctorSpeciality });
        setName('');
        setPhoneNumber('');
        setDate('');
        setTime('');
    };

    return (
        <form onSubmit={handleFormSubmit} className="appointment-form" noValidate>
            <div className="form-group">
                <label htmlFor="appt-name">Name:</label>
                <input type="text" id="appt-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Patient name" />
                {errors.name && <div className="err">{errors.name}</div>}
            </div>
            <div className="form-group">
                <label htmlFor="appt-phone">Phone Number:</label>
                <input
                    type="tel"
                    id="appt-phone"
                    inputMode="numeric"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit phone number"
                />
                {errors.phoneNumber && <div className="err">{errors.phoneNumber}</div>}
            </div>
            <div className="form-group">
                <label htmlFor="appt-date">Date of Appointment:</label>
                <input type="date" id="appt-date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} />
                {errors.date && <div className="err">{errors.date}</div>}
            </div>
            <div className="form-group">
                <label htmlFor="appt-time">Book Time Slot:</label>
                <select id="appt-time" value={time} onChange={(e) => setTime(e.target.value)}>
                    <option value="">Select a time slot</option>
                    {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                    ))}
                </select>
                {errors.time && <div className="err">{errors.time}</div>}
            </div>
            <button type="submit">Book Now</button>
        </form>
    );
};

export default AppointmentForm;
