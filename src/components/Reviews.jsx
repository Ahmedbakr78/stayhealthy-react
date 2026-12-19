import { useState } from "react";

export default function Reviews({ consultations }) {
  const [reviews, setReviews] = useState([]);
  const [text, setText] = useState("");
  const [target, setTarget] = useState(consultations[0]?.id || "");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) { setError("Write something first."); return; }
    if (reviews.some((r) => r.consultationId === Number(target))) {
      setError("You already reviewed this consultation.");
      return;
    }
    setReviews([...reviews, { consultationId: Number(target), text }]);
    setText("");
    setError("");
  };

  return (
    <section aria-labelledby="reviews-title">
      <h2 id="reviews-title">My consultations &amp; reviews</h2>
      {consultations.length === 0 ? (
        <p>No consultations yet - book an appointment first.</p>
      ) : (
        <ul className="bookings">
          {consultations.map((c) => (
            <li key={c.id}>
              {c.doctorName} ({c.specialty}) - {c.date}
              {reviews.some((r) => r.consultationId === c.id) && <em> ✔ reviewed</em>}
            </li>
          ))}
        </ul>
      )}
      <form className="card" onSubmit={submit}>
        <h3>Leave a review</h3>
        <label htmlFor="rv-target">Consultation</label>
        <select id="rv-target" value={target} onChange={(e) => setTarget(e.target.value)}>
          {consultations.map((c) => (
            <option key={c.id} value={c.id}>{c.doctorName}</option>
          ))}
        </select>
        <label htmlFor="rv-text">Review</label>
        <textarea id="rv-text" rows="3" value={text} onChange={(e) => setText(e.target.value)} />
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit">Submit review</button>
      </form>
      {reviews.length > 0 && (
        <div>
          <h3>Submitted reviews</h3>
          {reviews.map((r) => (
            <p key={r.consultationId} className="review">⭐ {r.text}</p>
          ))}
        </div>
      )}
    </section>
  );
}
