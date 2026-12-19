import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import LandingPage from "./components/LandingPage.jsx";
import Sign_Up from "./components/Sign_Up.jsx";
import Login from "./components/Login.jsx";
import Appointment from "./components/Appointment.jsx";
import ProfileCard from "./components/ProfileCard.jsx";
import GiveReviews from "./components/GiveReviews.jsx";
import Notification from "./components/Notification.jsx";
import Footer from "./components/Footer.jsx";
import { doctors as allDoctors } from "./data/doctors.js";
import "./App.css";

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export default function App() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(() => load("stayhealthy_user", null));
  const [bookings, setBookings] = useState(() => load("stayhealthy_bookings", []));
  const [notice, setNotice] = useState("");

  useEffect(() => { localStorage.setItem("stayhealthy_bookings", JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { if (user) localStorage.setItem("stayhealthy_user", JSON.stringify(user)); }, [user]);

  // App-wide reminder: whenever a booking exists, notify everywhere in the app
  useEffect(() => {
    if (bookings.length > 0) {
      const next = bookings[bookings.length - 1];
      setNotice(`Reminder: you have an appointment with ${next.doctorName} on ${next.date}${next.time ? " at " + next.time : ""}.`);
    }
  }, [bookings]);

  const book = (doctor, details) => {
    const booking = {
      id: Date.now(),
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: details?.date || new Date().toLocaleDateString(),
      time: details?.time || "",
      patient: details?.name || user?.name || "",
      phone: details?.phone || "",
    };
    setBookings((prev) => [...prev, booking]);
    return booking;
  };

  const cancel = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  const logout = () => { localStorage.removeItem("stayhealthy_user"); setUser(null); setPage("home"); };

  return (
    <div className="app">
      <Notification message={notice} onClose={() => setNotice("")} />
      <Navbar user={user} onNavigate={setPage} onLogout={logout} />
      <main>
        {page === "home" && (
          <LandingPage
            search={search}
            onSearch={setSearch}
            doctors={allDoctors}
            onBook={(d) => { book(d); }}
            bookings={bookings}
            onCancel={cancel}
          />
        )}
        {page === "signup" && <Sign_Up onSignedUp={(u) => { setUser(u); setPage("home"); }} />}
        {page === "login" && <Login onLoggedIn={(u) => { setUser(u); setPage("home"); }} />}
        {page === "appointment" && (
          <Appointment
            doctors={allDoctors}
            bookings={bookings}
            onBook={book}
            onCancel={cancel}
            user={user}
          />
        )}
        {page === "profile" && <ProfileCard user={user} onUpdate={setUser} />}
        {page === "reviews" && <GiveReviews consultations={bookings} />}
      </main>
      <Footer />
    </div>
  );
}
