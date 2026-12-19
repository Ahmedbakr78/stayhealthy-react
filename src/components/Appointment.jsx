import { useState } from "react";
import FindDoctorSearch from "./FindDoctorSearch.jsx";
import DoctorCard from "./DoctorCard.jsx";
import AppointmentForm from "./AppointmentForm.jsx";
import AppointmentFormIC from "./AppointmentFormIC.jsx";

export default function Appointment({ doctors, bookings, onBook, onCancel, user }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [contact, setContact] = useState(null);

  const filtered = doctors.filter(
    (d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section aria-labelledby="appt-title">
      <h2 id="appt-title">Book an appointment</h2>
      {!user && <p className="error">Tip: login first so your bookings are saved to your profile.</p>}
      <FindDoctorSearch search={search} onSearch={setSearch} />
      <div className="doctor-list">
        {filtered.map((d) => {
          const booking = bookings.find((b) => b.doctorId === d.id);
          return (
            <DoctorCard
              key={d.id}
              doctor={d}
              onBook={(doc) => setSelected(doc)}
              booked={!!booking}
              bookingId={booking?.id}
              onCancel={onCancel}
            />
          );
        })}
      </div>

      {selected && !contact && (
        <AppointmentFormIC onSubmit={(c) => setContact(c)} />
      )}
      {selected && contact && (
        <AppointmentForm
          doctor={selected}
          onBooked={(details) => {
            onBook(selected, { ...details, ...contact });
            setSelected(null);
            setContact(null);
          }}
        />
      )}

      <h3>Your bookings</h3>
      {bookings.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        <ul className="bookings">
          {bookings.map((b) => (
            <li key={b.id}>{b.doctorName} ({b.specialty}) - {b.date}{b.time ? " at " + b.time : ""}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
