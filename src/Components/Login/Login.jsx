// Following code has been commented with appropriate comments for your reference.
import React, { useState, useEffect } from 'react';
import './Login.css';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

const Login = () => {
  // State variables for email, password and validation messages
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [showerr, setShowerr] = useState('');

  // Get navigation function from react-router-dom
  const navigate = useNavigate();

  // Check if user is already authenticated, then redirect to home page
  useEffect(() => {
    if (sessionStorage.getItem('auth-token')) {
      navigate('/');
    }
  }, [navigate]);

  // Validate the email and password before calling the server
  const validate = () => {
    const fieldErrors = {};
    if (!email) fieldErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fieldErrors.email = 'Enter a valid email, for example user@example.com.';
    if (!password) fieldErrors.password = 'Password is required.';
    else if (password.length < 8) fieldErrors.password = 'Password must be at least 8 characters.';
    return fieldErrors;
  };

  // Function to handle login form submission
  const login = async (e) => {
    e.preventDefault();
    setShowerr('');
    const fieldErrors = validate();
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    try {
      // Send a POST request to the login API endpoint
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      // Parse the response JSON
      const json = await res.json();
      if (json.authtoken) {
        // If authentication token is received, store it in session storage
        sessionStorage.setItem('auth-token', json.authtoken);
        sessionStorage.setItem('email', email);

        // Load the user's name and phone so other components can prefill forms
        try {
          const userRes = await fetch(`${API_URL}/api/auth/user`, { headers: { Email: email } });
          if (userRes.ok) {
            const user = await userRes.json();
            sessionStorage.setItem('name', user.name);
            sessionStorage.setItem('phone', user.phone);
          }
        } catch {
          // The profile details are optional for login
        }

        // Redirect to home page and reload the window
        navigate('/');
        window.location.reload();
      } else {
        // Handle errors if authentication fails
        if (json.errors) {
          setShowerr(json.errors.map((error) => error.msg).join(' '));
        } else {
          setShowerr(json.error);
        }
      }
    } catch {
      setShowerr('The server is not reachable. Try again in a moment.');
    }
  };

  const handleReset = () => {
    setEmail('');
    setPassword('');
    setErrors({});
    setShowerr('');
  };

  return (
    <div>
      <div className="container">
        <div className="login-grid">
          <div className="login-text">
            <h2>Login</h2>
          </div>
          <div className="login-text">
            Are you a new member?{' '}
            <span>
              <Link to="/signup" style={{ color: '#2190FF' }}>
                Sign Up Here
              </Link>
            </span>
          </div>
          <div className="login-form">
            <form onSubmit={login} onReset={handleReset} noValidate>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                {/* Input field for email */}
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  name="email"
                  id="email"
                  className="form-control"
                  placeholder="Enter your email"
                  aria-describedby="helpId"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <div className="err">{errors.email}</div>}
              </div>
              {/* Input field for password */}
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  name="password"
                  id="password"
                  className="form-control"
                  placeholder="Enter your password"
                  aria-describedby="helpId"
                  aria-invalid={!!errors.password}
                />
                {errors.password && <div className="err">{errors.password}</div>}
              </div>
              {showerr && <div className="err server-err" role="alert">{showerr}</div>}
              <div className="btn-group">
                {/* Login button */}
                <button type="submit" className="btn btn-primary">
                  Login
                </button>
                <button type="reset" className="btn btn-danger">
                  Reset
                </button>
              </div>
              <div className="login-text">
                <a href="#">Forgot Password?</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
