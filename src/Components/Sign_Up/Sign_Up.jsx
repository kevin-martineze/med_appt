// Following code has been commented with appropriate comments for your reference.
import React, { useState } from 'react';
import './Sign_Up.css';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

// Validation rules for each field
const validate = ({ role, name, phone, email, password }) => {
    const errors = {};
    if (!role) errors.role = 'Select your role.';
    if (name.trim().length < 4) errors.name = 'Name must be at least 4 characters.';
    if (!/^\d{10}$/.test(phone)) errors.phone = 'Phone number must be exactly 10 digits.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Enter a valid email, for example user@example.com.';
    if (password.length < 8) errors.password = 'Password must be at least 8 characters.';
    return errors;
};

// Function component for Sign Up form
const Sign_Up = () => {
    // State variables using useState hook
    const [role, setRole] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({}); // Field validation errors
    const [showerr, setShowerr] = useState(''); // Error returned by the server
    const navigate = useNavigate(); // Navigation hook from react-router

    // Function to handle form submission
    const register = async (e) => {
        e.preventDefault(); // Prevent default form submission
        setShowerr('');

        const fieldErrors = validate({ role, name, phone, email, password });
        setErrors(fieldErrors);
        if (Object.keys(fieldErrors).length > 0) return;

        try {
            // API Call to register user
            const response = await fetch(`${API_URL}/api/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    role: role,
                    name: name,
                    email: email,
                    password: password,
                    phone: phone,
                }),
            });

            const json = await response.json(); // Parse the response JSON

            if (json.authtoken) {
                // Store user data in session storage
                sessionStorage.setItem('auth-token', json.authtoken);
                sessionStorage.setItem('name', name);
                sessionStorage.setItem('phone', phone);
                sessionStorage.setItem('email', email);
                sessionStorage.setItem('role', role);

                // Redirect user to home page
                navigate('/');
                window.location.reload(); // Refresh the page
            } else {
                const serverErrors = json.errors || json.error;
                if (Array.isArray(serverErrors)) {
                    setShowerr(serverErrors.map((error) => error.msg).join(' '));
                } else {
                    setShowerr(serverErrors);
                }
            }
        } catch {
            setShowerr('The server is not reachable. Try again in a moment.');
        }
    };

    const handleReset = () => {
        setRole('');
        setName('');
        setPhone('');
        setEmail('');
        setPassword('');
        setErrors({});
        setShowerr('');
    };

    // JSX to render the Sign Up form
    return (
        <div className="container" style={{ marginTop: '5%' }}>
            <div className="signup-grid">
                <div className="signup-text">
                    <h1>Sign Up</h1>
                </div>
                <div className="signup-text1">
                    Already a member? <span><Link to="/login" style={{ color: '#2190FF' }}>Login</Link></span>
                </div>
                <div className="signup-form">
                    <form method="POST" onSubmit={register} onReset={handleReset} noValidate>
                        <div className="form-group">
                            <label htmlFor="role">Role</label>
                            <select value={role} onChange={(e) => setRole(e.target.value)} name="role" id="role" className="form-control" aria-invalid={!!errors.role}>
                                <option value="">Select your role</option>
                                <option value="Doctor">Doctor</option>
                                <option value="Patient">Patient</option>
                            </select>
                            {errors.role && <div className="err">{errors.role}</div>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input value={name} type="text" onChange={(e) => setName(e.target.value)} name="name" id="name" className="form-control" placeholder="Enter your name" aria-invalid={!!errors.name} />
                            {errors.name && <div className="err">{errors.name}</div>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Phone</label>
                            <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} type="tel" inputMode="numeric" name="phone" id="phone" className="form-control" placeholder="Enter your 10-digit phone number" aria-invalid={!!errors.phone} />
                            {errors.phone && <div className="err">{errors.phone}</div>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" name="email" id="email" className="form-control" placeholder="Enter your email" aria-invalid={!!errors.email} />
                            {errors.email && <div className="err">{errors.email}</div>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" name="password" id="password" className="form-control" placeholder="Enter your password" aria-invalid={!!errors.password} />
                            {errors.password && <div className="err">{errors.password}</div>}
                        </div>
                        {showerr && <div className="err server-err" role="alert">{showerr}</div>}
                        <div className="btn-group">
                            <button type="submit" className="btn btn-primary">Submit</button>
                            <button type="reset" className="btn btn-danger">Reset</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        /* Note: Sign up role is not stored in the database. It is kept in session storage. */
    );
};

export default Sign_Up; // Export the Sign_Up component for use in other components
