import { Link, useNavigate } from "react-router-dom";

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const logout = () => {
    // ❌ remove persistence
    localStorage.removeItem("user");

    // ✅ update state
    setUser(null);

    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">Event Management</span>

      <div className="d-flex gap-3 align-items-center">
        <Link className="nav-link text-white" to="/user">Home</Link>
        <Link className="nav-link text-white" to="/venues">Venues</Link>
        <Link className="nav-link text-white" to="/events">Events</Link>
        <Link className="nav-link text-white" to="/book">Booking</Link>
        <Link
          className="nav-link text-white"
          to={`/history/${user.userId}`}
        >
          My Bookings
        </Link>

        <span className="text-white small">👋 {user.name}</span>

        <button
          className="btn btn-outline-light btn-sm"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
