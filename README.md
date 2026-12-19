# StayHealthy - Medical Appointment Booking (React)

A front-end capstone project: a responsive medical appointment booking platform built with React + Vite.

## Features
- Doctor search by name or specialty
- Appointment booking with contact info (Name, Phone) + full form (Date, Time)
- Cancel appointment logic
- App-wide notification banner for reminders
- Sign up / Login backed by a small auth API (with localStorage fallback)
- Profile card with edit form
- Consultation reviews with post-submission disabling
- Accessible, responsive UI with SEO meta tags

## Project structure
```
src/
  App.jsx                     # app shell + routing + Notification integration
  components/
    Navbar.jsx                # navigation + logout
    Sign_Up.jsx               # registration form (invokes /register)
    Login.jsx                 # login form (invokes /login)
    FindDoctorSearch.jsx      # doctor search
    DoctorCard.jsx            # doctor card + cancel logic
    AppointmentForm.jsx       # Name, Phone, Date, Time
    AppointmentFormIC.jsx     # Name + Phone only
    GiveReviews.jsx           # review form + disabling after submission
    ProfileCard.jsx           # profile UI + edit form
    Notification.jsx          # app-wide notification
    LandingPage.jsx, Appointment.jsx, Footer.jsx
  data/doctors.js
server/
  api.cjs                     # auth API: POST /register, POST /login (port 5000)
```

## Setup instructions
1. Install dependencies:
   ```
   npm install
   ```
2. Start the auth API (optional - the UI falls back to localStorage):
   ```
   node server/api.cjs
   ```
3. Run the dev server:
   ```
   npm run dev
   ```
4. Production build and preview:
   ```
   npm run build
   npm run preview
   ```

## Screenshots
See the `screenshots/` folder (navbar, sign-up, login, launch). `patient_report.pdf` contains a sample patient report.

Built by Ahmed Abobakr as part of the IBM Front-End Development Capstone.
