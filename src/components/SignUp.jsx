import { useState } from "react";

export default function SignUp({ onSignedUp }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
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
    localStorage.setItem("stayhealthy_user", JSON.stringify({ name: form.name, email: form.email }));
    onSignedUp({ name: form.name, email: form.email });
  };

  return (
    <section className="card" aria-labelledby="signup-title">
      <h2 id="signup-title">Create your StayHealthy account</h2>
      <form onSubmit={submit} noValidate>
        <label htmlFor="su-name">Name</label>
        <input id="su-name" name="name" value={form.name} onChange={change} />

        <label htmlFor="su-email">Email</label>
        <input id="su-email" name="email" type="email" value={form.email} onChange={change} />

        <label htmlFor="su-phone">Phone</label>
        <input id="su-phone" name="phone" type="tel" value={form.phone} onChange={change} />

        <label htmlFor="su-pass">Password</label>
        <input id="su-pass" name="password" type="password" value={form.password} onChange={change} />

        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit">Sign Up</button>
      </form>
    </section>
  );
}
