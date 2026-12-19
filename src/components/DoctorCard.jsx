export default function DoctorCard({ doctor, onBook, booked, onCancel, bookingId }) {
  return (
    <article className="doctor-card">
      <div className="avatar">{doctor.name.split(" ").map((p) => p[0]).slice(1, 3).join("")}</div>
      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <p>{doctor.specialty} • {doctor.clinic}</p>
        <p>{doctor.experience} yrs experience • ⭐ {doctor.rating}</p>
      </div>
      {booked ? (
        <button
          className="book-btn cancel"
          onClick={() => onCancel(bookingId)}
          aria-label={`Cancel appointment with ${doctor.name}`}
        >
          Cancel
        </button>
      ) : (
        <button
          className="book-btn"
          onClick={() => onBook(doctor)}
          aria-label={`Book appointment with ${doctor.name}`}
        >
          Book
        </button>
      )}
    </article>
  );
}
