// Following code has been commented with appropriate comments for your reference.
import React, { useState } from 'react';

// Star rating selector from 1 to 5
const StarRating = ({ value, onChange }) => (
  <div className="star-rating" role="radiogroup" aria-label="Rating">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        type="button"
        key={star}
        role="radio"
        aria-checked={value === star}
        aria-label={`${star} star${star > 1 ? 's' : ''}`}
        className={star <= value ? 'star filled' : 'star'}
        onClick={() => onChange(star)}
      >
        ★
      </button>
    ))}
  </div>
);

// Function component for giving a review about one consultation
function GiveReviews({ doctor, onSubmit, onClose }) {
  // State variables using useState hook
  const [showWarning, setShowWarning] = useState(false);
  // True once the review is submitted; the form is then disabled
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: sessionStorage.getItem('name') || '',
    review: '',
    rating: 0,
  });

  // Function to handle form input changes
  const handleChange = (e) => {
    // Update the form data based on user input
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Check if all required fields are filled before submission
    if (formData.name.trim() && formData.review.trim() && formData.rating > 0) {
      setShowWarning(false);
      setSubmitted(true);
      onSubmit(formData);
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div className="give-review">
      <form onSubmit={handleSubmit} noValidate>
        <fieldset disabled={submitted} className="give-review__fieldset">
        <h2>Give Your Feedback</h2>
        <p className="give-review__doctor">
          {doctor.name} · {doctor.speciality}
        </p>
        {/* Display warning message if not all fields are filled */}
        {showWarning && <p className="warning" role="alert">Please fill out all fields and choose a rating.</p>}
        <div className="give-review__field">
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} />
        </div>
        <div className="give-review__field">
          <label htmlFor="review">Review:</label>
          <textarea id="review" name="review" rows="4" value={formData.review} onChange={handleChange} />
        </div>
        <div className="give-review__field">
          <span className="give-review__label">Rating:</span>
          <StarRating value={formData.rating} onChange={(rating) => setFormData({ ...formData, rating })} />
        </div>
        <div className="give-review__actions">
          {/* Submit button for form submission */}
          {/* Submit button is disabled after the review is submitted */}
          <button type="submit" className="btn-submit" disabled={submitted}>
            {submitted ? 'Review submitted' : 'Submit'}
          </button>
          <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
        </div>
        </fieldset>
      </form>
    </div>
  );
}

export default GiveReviews;
