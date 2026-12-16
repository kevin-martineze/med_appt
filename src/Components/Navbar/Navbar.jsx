import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Navbar.css";

// Function component for the navigation bar shown on every page
const Navbar = () => {
  const [click, setClick] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  // Toggle the menu on small screens
  const handleClick = () => setClick(!click);

  // Clear the session and local data, then show the Sign Up and Login buttons again
  const handleLogout = () => {
    sessionStorage.removeItem("auth-token");
    sessionStorage.removeItem("name");
    sessionStorage.removeItem("email");
    sessionStorage.removeItem("phone");
    localStorage.removeItem("doctorData");
    setIsLoggedIn(false);
    setUsername("");
    setShowDropdown(false);
    navigate("/");
    window.location.reload();
  };

  const handleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("email");
    if (storedEmail) {
      setIsLoggedIn(true);
      // Show the part of the email before the @ symbol as the user name
      setUsername(storedEmail.split("@")[0]);
    }
  }, []);

  return (
    <nav>
      <div className="nav__logo">
        <Link to="/">
          StayHealthy <i style={{ color: "#2190FF" }} className="fa fa-user-md"></i>
        </Link>
        <span>.</span>
      </div>
      <button
        className="nav__icon"
        onClick={handleClick}
        aria-label={click ? "Close menu" : "Open menu"}
        aria-expanded={click}
      >
        <i className={click ? "fa fa-times" : "fa fa-bars"}></i>
      </button>
      <ul className={click ? "nav__links active" : "nav__links"}>
        <li className="link">
          <Link to="/">Home</Link>
        </li>
        <li className="link">
          <Link to="/booking-consultation">Appointments</Link>
        </li>
        <li className="link">
          <Link to="/instant-consultation">Instant Consultation</Link>
        </li>
        <li className="link">
          <Link to="/reviews">Reviews</Link>
        </li>
        {isLoggedIn ? (
          <>
            <li className="link welcome-user">
              <button
                className="welcome-btn"
                onClick={handleDropdown}
                aria-haspopup="true"
                aria-expanded={showDropdown}
              >
                Welcome, {username} <i className="fa fa-caret-down"></i>
              </button>
              {showDropdown && (
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/profile" onClick={() => setShowDropdown(false)}>Your Profile</Link>
                  </li>
                  <li>
                    <Link to="/reports" onClick={() => setShowDropdown(false)}>Your Reports</Link>
                  </li>
                </ul>
              )}
            </li>
            <li className="link">
              <button className="btn2" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li className="link">
              <Link to="/signup">
                <button className="btn1">Sign Up</button>
              </Link>
            </li>
            <li className="link">
              <Link to="/login">
                <button className="btn1">Login</button>
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
