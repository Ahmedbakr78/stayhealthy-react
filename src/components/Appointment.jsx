import { useState } from "react";
import FindDoctorSearch from "./FindDoctorSearch.jsx";
import DoctorCard from "./DoctorCard.jsx";

export default function Appointment({ doctors, bookings, onBook, user }) {
  const [search, setSearch] = useState("");
  const filtered = doctors.filter(
    (d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <section aria-labelledby="appt-title">
      <h2 id="appt-title">Book an appointment</h2>
      {!user && <p className="error">Tip: login first so your bookings are saved to your profile.</p>}
      <FindDoctorSearch search={search} onSearch={setSearch} />
      <div className="doctor-list">
        {filtered.map((d) => (
          <DoctorCard key={d.id} doctor={d} onBook={onBook} booked={bookings.some((b) => b.doctorId === d.id)} />
        ))}
      </div>
      <h3>Your bookings</h3>
      {bookings.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        <ul className="bookings">
          {bookings.map((b) => (
            <li key={b.id}>{b.doctorName} ({b.specialty}) - booked on {b.date}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
