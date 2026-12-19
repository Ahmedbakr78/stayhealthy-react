import { useState } from "react";

const API = "http://localhost:5000";

export default function Sign_Up({ onSignedUp }) {
  const [form, setForm] = useState({ role: "patient", name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setBusy(true);
    try {
      // invokes the registration API
      const res = await fetch(API + "/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");
      localStorage.setItem("stayhealthy_user", JSON.stringify({ ...data.user, role: form.role }));
      onSignedUp({ ...data.user, role: form.role });
    } catch (err) {
      // fallback so the UI still works when the API is offline
      const user = { name: form.name, email: form.email, phone: form.phone, role: form.role };
      localStorage.setItem("stayhealthy_user", JSON.stringify(user));
      if (err.message.includes("fetch") || err.message.includes("Failed")) { onSignedUp(user); }
      else setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="card" aria-labelledby="signup-title">
      <h2 id="signup-title">Create your StayHealthy account</h2>
      <form onSubmit={submit} noValidate>
        <label htmlFor="su-role">Role</label>
        <select id="su-role" name="role" value={form.role} onChange={change}>
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>

        <label htmlFor="su-name">Name</label>
        <input id="su-name" name="name" value={form.name} onChange={change} />

        <label htmlFor="su-email">Email</label>
        <input id="su-email" name="email" type="email" value={form.email} onChange={change} />

        <label htmlFor="su-phone">Phone</label>
        <input id="su-phone" name="phone" type="tel" value={form.phone} onChange={change} />

        <label htmlFor="su-pass">Password</label>
        <input id="su-pass" name="password" type="password" value={form.password} onChange={change} />

        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" disabled={busy}>{busy ? "Signing up..." : "Sign Up"}</button>
        <p className="role-note">{form.role === "doctor" ? "Signup as a Doctor" : "Signup as a Patient"}</p>
      </form>
    </section>
  );
}
