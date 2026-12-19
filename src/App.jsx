import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import LandingPage from "./components/LandingPage.jsx";
import SignUp from "./components/SignUp.jsx";
import Login from "./components/Login.jsx";
import Appointment from "./components/Appointment.jsx";
import Profile from "./components/Profile.jsx";
import Reviews from "./components/Reviews.jsx";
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

  useEffect(() => { localStorage.setItem("stayhealthy_bookings", JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { if (user) localStorage.setItem("stayhealthy_user", JSON.stringify(user)); }, [user]);

  const book = (doctor) => {
    const booking = {
      id: Date.now(),
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: new Date().toLocaleDateString(),
    };
    setBookings([...bookings, booking]);
  };

  const logout = () => { localStorage.removeItem("stayhealthy_user"); setUser(null); setPage("home"); };

  return (
    <div className="app">
      <Navbar user={user} onNavigate={setPage} onLogout={logout} />
      <main>
        {page === "home" && (
          <LandingPage
            search={search}
            onSearch={setSearch}
            doctors={allDoctors}
            onBook={book}
            bookedIds={bookings.map((b) => b.doctorId)}
          />
        )}
        {page === "signup" && <SignUp onSignedUp={(u) => { setUser(u); setPage("home"); }} />}
        {page === "login" && <Login onLoggedIn={(u) => { setUser(u); setPage("home"); }} />}
        {page === "appointment" && <Appointment doctors={allDoctors} bookings={bookings} onBook={book} user={user} />}
        {page === "profile" && <Profile user={user} onUpdate={setUser} />}
        {page === "reviews" && <Reviews consultations={bookings} />}
      </main>
      <Footer />
    </div>
  );
}
