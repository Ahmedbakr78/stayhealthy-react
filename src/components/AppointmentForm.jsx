import { useState } from "react";

// Full appointment form - Name, Phone Number, Date and Time
export default function AppointmentForm({ doctor, onBooked }) {
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) {
      setError("Please fill in all fields.");
      return;
    }
    onBooked({ ...form, doctorId: doctor.id, doctorName: doctor.name, specialty: doctor.specialty });
    setError("");
    setForm({ name: "", phone: "", date: "", time: "" });
  };

  return (
    <form className="card" onSubmit={submit} aria-labelledby="af-title">
      <h3 id="af-title">Book with {doctor.name}</h3>
      <label htmlFor="af-name">Name</label>
      <input id="af-name" name="name" value={form.name} onChange={change} />
      <label htmlFor="af-phone">Phone Number</label>
      <input id="af-phone" name="phone" type="tel" value={form.phone} onChange={change} />
      <label htmlFor="af-date">Date</label>
      <input id="af-date" name="date" type="date" value={form.date} onChange={change} />
      <label htmlFor="af-time">Time</label>
      <input id="af-time" name="time" type="time" value={form.time} onChange={change} />
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit">Confirm appointment</button>
    </form>
  );
}
