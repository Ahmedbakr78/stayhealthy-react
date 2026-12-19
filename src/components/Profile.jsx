import { useState } from "react";

export default function Profile({ user, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");

  const save = (e) => {
    e.preventDefault();
    onUpdate({ ...user, name, phone });
    setEditing(false);
  };

  if (!user) return <p>Please login to view your profile.</p>;

  return (
    <section className="card" aria-labelledby="profile-title">
      <h2 id="profile-title">My Profile</h2>
      {editing ? (
        <form onSubmit={save}>
          <label htmlFor="pf-name">Name</label>
          <input id="pf-name" value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="pf-phone">Phone</label>
          <input id="pf-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>Cancel</button>
        </form>
      ) : (
        <>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone || "(not set)"}</p>
          <button onClick={() => setEditing(true)}>Edit</button>
        </>
      )}
    </section>
  );
}
