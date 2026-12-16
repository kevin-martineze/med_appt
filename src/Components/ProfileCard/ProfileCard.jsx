// Following code has been commented with appropriate comments for your reference.
// Import necessary modules from React and other files
import React, { useEffect, useState } from 'react';
import { API_URL } from '../../config';
import { useNavigate } from 'react-router-dom';
import './ProfileCard.css';

// Define a Function component called ProfileCard
const ProfileCard = () => {
  // Set up state variables using the useState hook
  const [userDetails, setUserDetails] = useState({});
  const [updatedDetails, setUpdatedDetails] = useState({});
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState('');
  // Access the navigation functionality from React Router
  const navigate = useNavigate();

  // Function to fetch user profile data from the API
  const fetchUserProfile = async () => {
    try {
      const authtoken = sessionStorage.getItem('auth-token');
      const email = sessionStorage.getItem('email'); // Get the email from session storage

      if (!authtoken) {
        navigate('/login');
      } else {
        const response = await fetch(`${API_URL}/api/auth/user`, {
          headers: {
            Authorization: `Bearer ${authtoken}`,
            Email: email, // Add the email to the headers
          },
        });
        if (response.ok) {
          const user = await response.json();
          setUserDetails(user);
          setUpdatedDetails(user);
        } else {
          throw new Error('Failed to fetch user profile');
        }
      }
    } catch (err) {
      console.error(err);
      setError('We could not load your profile. Try again in a moment.');
    }
  };

  // Use the useEffect hook to fetch user profile data when the component mounts
  useEffect(() => {
    const authtoken = sessionStorage.getItem('auth-token');
    if (!authtoken) {
      navigate('/login');
    } else {
      fetchUserProfile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  // Function to enable edit mode for profile details
  const handleEdit = () => {
    setError('');
    setEditMode(true);
  };

  // Function to update state when user inputs new data
  const handleInputChange = (e) => {
    setUpdatedDetails({
      ...updatedDetails,
      [e.target.name]: e.target.value,
    });
  };

  // Function to handle form submission when user saves changes
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!updatedDetails.name || updatedDetails.name.trim().length < 4) {
      setError('Name must be at least 4 characters.');
      return;
    }
    if (!/^\d{10}$/.test(updatedDetails.phone || '')) {
      setError('Phone number must be exactly 10 digits.');
      return;
    }

    try {
      const authtoken = sessionStorage.getItem('auth-token');
      const email = sessionStorage.getItem('email'); // Get the email from session storage

      if (!authtoken || !email) {
        navigate('/login');
        return;
      }

      const payload = { ...updatedDetails };
      const response = await fetch(`${API_URL}/api/auth/user`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${authtoken}`,
          'Content-Type': 'application/json',
          Email: email,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        // Update the user details in session storage
        sessionStorage.setItem('name', updatedDetails.name);
        sessionStorage.setItem('phone', updatedDetails.phone);

        setUserDetails(updatedDetails);
        setEditMode(false);
        setError('');
      } else {
        throw new Error('Failed to update profile');
      }
    } catch (err) {
      console.error(err);
      setError('We could not save your changes. Try again.');
    }
  };

  // Render the profile card with different sections based on edit mode
  return (
    <div className="profile-container">
      {editMode ? (
        <form onSubmit={handleSubmit}>
          <h2>Edit your profile</h2>
          <label>
            Email
            <input type="email" name="email" value={userDetails.email || ''} disabled />
          </label>
          <label>
            Name
            <input type="text" name="name" value={updatedDetails.name || ''} onChange={handleInputChange} />
          </label>
          <label>
            Phone
            <input
              type="text"
              name="phone"
              inputMode="numeric"
              value={updatedDetails.phone || ''}
              onChange={(e) => handleInputChange({ target: { name: 'phone', value: e.target.value.replace(/\D/g, '').slice(0, 10) } })}
            />
          </label>
          {error && <p className="profile-error" role="alert">{error}</p>}
          <button type="submit">Save</button>
          <button type="button" className="profile-cancel" onClick={() => { setUpdatedDetails(userDetails); setEditMode(false); setError(''); }}>
            Cancel
          </button>
        </form>
      ) : (
        <div className="profile-details">
          <div className="profile-avatar" aria-hidden="true">
            {(userDetails.name || '?').charAt(0).toUpperCase()}
          </div>
          <h1>Welcome, {userDetails.name}</h1>
          <p><b>Email:</b> {userDetails.email}</p>
          <p><b>Phone:</b> {userDetails.phone}</p>
          {error && <p className="profile-error" role="alert">{error}</p>}
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
};

// Export the ProfileCard component as the default export
export default ProfileCard;
