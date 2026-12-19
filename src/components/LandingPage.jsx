import FindDoctorSearch from "./FindDoctorSearch.jsx";
import DoctorCard from "./DoctorCard.jsx";

export default function LandingPage({ search, onSearch, doctors, onBook, bookings, onCancel }) {
  const filtered = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <section aria-labelledby="landing-title">
      <h1 id="landing-title">Your health, one appointment away</h1>
      <p>Search doctors by specialty and book an appointment in seconds.</p>
      <FindDoctorSearch search={search} onSearch={onSearch} />
      <div className="doctor-list">
        {filtered.length === 0 && <p>No doctors match your search.</p>}
        {filtered.map((d) => {
          const booking = bookings.find((b) => b.doctorId === d.id);
          return (
            <DoctorCard
              key={d.id}
              doctor={d}
              onBook={onBook}
              booked={!!booking}
              bookingId={booking?.id}
              onCancel={onCancel}
            />
          );
        })}
      </div>
    </section>
  );
}
