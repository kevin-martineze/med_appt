import React, { useState } from 'react';
import GiveReviews from './GiveReviews';
import './ReviewForm.css';

// Consultations the patient can review
const CONSULTATIONS = [
  { id: 1, name: 'Dr. Jiao Yang', speciality: 'Dentist' },
  { id: 2, name: 'Dr. Elizabeth Clark', speciality: 'Gynecologist/Obstetrician' },
  { id: 3, name: 'Dr. Patrick Wong', speciality: 'Bone' },
];

// Read a review already submitted for a doctor
const loadReview = (doctorName) => {
  try {
    return JSON.parse(localStorage.getItem(`reviewFormData_${doctorName}`));
  } catch {
    return null;
  }
};

// Reviews section: one row per consultation with a feedback button
const ReviewForm = () => {
  const [consultations] = useState(CONSULTATIONS);
  const [reviews, setReviews] = useState(() =>
    Object.fromEntries(CONSULTATIONS.map((doctor) => [doctor.name, loadReview(doctor.name)]))
  );
  const [activeDoctor, setActiveDoctor] = useState(null);

  // Save the review and disable the feedback button for that consultation
  const handleSubmit = (doctor, formData) => {
    localStorage.setItem(`reviewFormData_${doctor.name}`, JSON.stringify(formData));
    setReviews({ ...reviews, [doctor.name]: formData });
    setActiveDoctor(null);
  };

  return (
    <div className="reviews-container">
      <h1>Reviews</h1>
      <p className="reviews-intro">Tell us how your consultation went. You can review each consultation once.</p>
      <div className="reviews-table-wrapper">
        <table className="reviews-table">
          <thead>
            <tr>
              <th>Serial Number</th>
              <th>Doctor Name</th>
              <th>Doctor Speciality</th>
              <th>Provide feedback</th>
              <th>Review Given</th>
            </tr>
          </thead>
          <tbody>
            {consultations.map((doctor, index) => {
              const review = reviews[doctor.name];
              return (
                <tr key={doctor.id}>
                  <td>{index + 1}</td>
                  <td>{doctor.name}</td>
                  <td>{doctor.speciality}</td>
                  <td>
                    {/* Disabled once the patient has submitted a review */}
                    <button
                      className="feedback-btn"
                      onClick={() => setActiveDoctor(doctor)}
                      disabled={!!review}
                    >
                      {review ? 'Review submitted' : 'Click Here'}
                    </button>
                  </td>
                  <td className="review-given">
                    {review ? (
                      <>
                        <span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                          {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                        </span>
                        <span>{review.review}</span>
                      </>
                    ) : (
                      <span className="review-pending">Not reviewed yet</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {activeDoctor && (
        <GiveReviews
          key={activeDoctor.id}
          doctor={activeDoctor}
          onSubmit={(formData) => handleSubmit(activeDoctor, formData)}
          onClose={() => setActiveDoctor(null)}
        />
      )}
    </div>
  );
};

export default ReviewForm;
