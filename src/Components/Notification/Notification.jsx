// Following code has been commented with appropriate comments for your reference.
import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar';
import './Notification.css';

// Read the logged-in user, the last booked doctor and its appointments
const readStorage = () => {
  const storedUsername = sessionStorage.getItem('email');
  let storedDoctorData = null;
  let storedAppointmentData = null;
  try {
    storedDoctorData = JSON.parse(localStorage.getItem('doctorData'));
    storedAppointmentData = storedDoctorData ? JSON.parse(localStorage.getItem(storedDoctorData.name)) : null;
  } catch {
    storedDoctorData = null;
  }
  return { storedUsername, storedDoctorData, storedAppointmentData };
};

// Function component Notification to display user notifications
const Notification = ({ children }) => {
  // State variables to manage user authentication, username, doctor data and appointment data
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [doctorData, setDoctorData] = useState(null);
  const [appointmentData, setAppointmentData] = useState(null);
  // State variable that decides when the notification is shown
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Load the data on the first render and every time an appointment is booked or cancelled
    const syncFromStorage = () => {
      const { storedUsername, storedDoctorData, storedAppointmentData } = readStorage();
      setIsLoggedIn(!!storedUsername);
      setUsername(storedUsername ? storedUsername.split('@')[0] : '');
      setDoctorData(storedDoctorData);
      setAppointmentData(storedAppointmentData && storedAppointmentData.length > 0 ? storedAppointmentData : null);
      // Hide the notification when the appointment was cancelled
      setShowNotification(!!(storedDoctorData && storedAppointmentData && storedAppointmentData.length > 0));
    };

    syncFromStorage();
    window.addEventListener('appointments-updated', syncFromStorage);
    window.addEventListener('storage', syncFromStorage);
    return () => {
      window.removeEventListener('appointments-updated', syncFromStorage);
      window.removeEventListener('storage', syncFromStorage);
    };
  }, []);

  // Return JSX elements to display Navbar, children components and appointment details if user is logged in
  return (
    <div>
      {/* Render Navbar component */}
      <Navbar></Navbar>
      {/* Render children components */}
      {children}
      {/* Display appointment details if user is logged in and appointmentData is available */}
      {isLoggedIn && showNotification && appointmentData && (
        <>
          <div className="appointment-card" role="status" aria-live="polite">
            <div className="appointment-card__content">
              <button className="appointment-card__close" onClick={() => setShowNotification(false)} aria-label="Hide notification">&times;</button>
              <h3 className="appointment-card__title">Appointment Details</h3>
              <p className="appointment-card__message">
                <strong>User:</strong> {username}
              </p>
              <p className="appointment-card__message">
                <strong>Doctor:</strong> {doctorData?.name}
              </p>
              <p className="appointment-card__message">
                <strong>Speciality:</strong> {doctorData?.speciality}
              </p>
              {appointmentData.map((appointment) => (
                <div key={appointment.id} className="appointment-card__item">
                  <p className="appointment-card__message">
                    <strong>Name:</strong> {appointment.name}
                  </p>
                  <p className="appointment-card__message">
                    <strong>Phone Number:</strong> {appointment.phoneNumber}
                  </p>
                  <p className="appointment-card__message">
                    <strong>Date of Appointment:</strong> {appointment.date}
                  </p>
                  <p className="appointment-card__message">
                    <strong>Time Slot:</strong> {appointment.time}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// Export Notification component for use in other parts of the application
export default Notification;
