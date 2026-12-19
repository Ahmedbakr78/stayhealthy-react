export default function Navbar({ user, onNavigate, onLogout }) {
  return (
    <nav className="navbar" role="navigation" aria-label="Main">
      <span className="brand">StayHealthy</span>
      <div className="nav-links">
        <button className="link" onClick={() => onNavigate("home")}>Home</button>
        <button className="link" onClick={() => onNavigate("appointment")}>Appointments</button>
        {user ? (
          <>
            <button className="link" onClick={() => onNavigate("profile")}>Profile</button>
            <button className="link" onClick={() => onNavigate("reviews")}>Reviews</button>
            <button className="link" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <button className="link" onClick={() => onNavigate("signup")}>Sign Up</button>
            <button className="link" onClick={() => onNavigate("login")}>Login</button>
          </>
        )}
      </div>
    </nav>
  );
}
