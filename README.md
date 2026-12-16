# Medical Appointment Booking

StayHealthy Inc. medical appointment booking website, built with React (Vite), Express and MongoDB for the IBM Front-End Development Capstone.

## Features

- Sign up and log in, with validation on every field and a 10-digit phone number check.
- Navigation bar that shows the user name and a **Logout** button after login, with a dropdown for the profile and reports.
- Search doctors by specialty, see their experience and rating, and book or cancel appointments with a date and time slot.
- Instant consultation with available doctors.
- Notification with the appointment details on every page, hidden when the appointment is cancelled.
- Reviews of each consultation with a 1–5 star rating; the feedback button is disabled after one review.
- Profile page to view and edit the name and phone number.
- Reports page to view or download a patient report.

## Project structure

```
med_appt/
├── index.html            # SEO meta tags
├── server/               # Express API (register, login, user profile) + production build
└── src/
    ├── config.js         # API_URL
    ├── App.jsx           # Routes wrapped by the Notification component
    └── Components/
        ├── Landing_Page/  Navbar/  Sign_Up/  Login/
        ├── FindDoctorSearch/  DoctorCard/  AppointmentForm/  BookingConsultation.jsx
        ├── InstantConsultationBooking/
        ├── Notification/  ReviewForm/  ProfileCard/  ReportsLayout/
```

## Run locally

1. Start MongoDB and create `server/.env`:

   ```
   MONGO_URI=mongodb://root:<your-password>@127.0.0.1:27017
   JWT_SECRET=<any-long-random-string>
   ```

2. Install and build:

   ```bash
   npm install
   cd server && npm install && cd ..
   npm run build
   ```

3. Start the server, which serves the API and the production build on port 8181:

   ```bash
   cd server && node index
   ```

For development, run `npm run dev` in the root folder while the server is running.

## Screenshots

The lab screenshots are in the [screenshots](./screenshots) folder.
