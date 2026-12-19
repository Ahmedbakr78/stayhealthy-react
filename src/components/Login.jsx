import { useState } from "react";

const API = "http://localhost:5000";

export default function Login({ onLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError("Please enter email and password."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Invalid email format."); return; }
    try {
      // invokes the login authentication API
      const res = await fetch(API + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message || "Login failed."); return; }
      localStorage.setItem("stayhealthy_user", JSON.stringify(data.user));
      onLoggedIn(data.user);
    } catch {
      // fallback when the API is offline
      const stored = JSON.parse(localStorage.getItem("stayhealthy_user") || "null");
      if (!stored) { setError("No account found. Please sign up first."); return; }
      if (stored.email !== email) { setError("Email does not match our records."); return; }
      onLoggedIn(stored);
    }
  };

  return (
    <section className="card" aria-labelledby="login-title">
      <h2 id="login-title">Login to StayHealthy</h2>
      <form onSubmit={submit} noValidate>
        <label htmlFor="li-email">Email</label>
        <input id="li-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="li-pass">Password</label>
        <input id="li-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </section>
  );
}
