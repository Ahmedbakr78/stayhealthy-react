import { useState } from "react";

// Appointment Info & Contact - only Name and Phone Number fields
export default function AppointmentFormIC({ onSubmit }) {
  const [form, setForm] = useState({ name: "", phone: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please provide both name and phone number.");
      return;
    }
    if (!/^[0-9+()\-\s]{7,15}$/.test(form.phone)) {
      setError("Please enter a valid phone number.");
      return;
    }
    onSubmit(form);
    setError("");
    setForm({ name: "", phone: "" });
  };

  return (
    <form className="card" onSubmit={submit} aria-labelledby="ic-title">
      <h3 id="ic-title">Appointment contact info</h3>
      <label htmlFor="ic-name">Name</label>
      <input id="ic-name" name="name" value={form.name} onChange={change} />
      <label htmlFor="ic-phone">Phone Number</label>
      <input id="ic-phone" name="phone" type="tel" value={form.phone} onChange={change} />
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit">Provide details</button>
    </form>
  );
}
