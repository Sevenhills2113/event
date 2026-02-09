
import { Link, useNavigate } from "react-router-dom";

function Sidebar({ user, setUser }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login", { replace: true });
  };

  return (
    <div className="sidebar bg-dark text-white d-flex flex-column">
      <h4 className="text-center py-3 border-bottom">
        Event App
      </h4>

      <ul className="nav flex-column px-2">

        <li className="nav-item">
          <Link className="nav-link text-white" to="/user">
            🏠 Home
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/venues">
            📍 Venues
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/events">
            🎉 Events
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/book">
            🎟 Book Event
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to={`/history/${user.userId}`}
          >
            📖 My Bookings
          </Link>
        </li>

      </ul>

      <div className="mt-auto p-3 border-top">
        <div className="small mb-2">
          👋 {user.name}
        </div>

        <button
          className="btn btn-outline-light btn-sm w-100"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
