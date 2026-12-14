import { Link, useNavigate } from "react-router-dom";
import { clearCurrentUser, getCurrentUser } from "../services/authService";

function Navbar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  function handleLogout() {
    clearCurrentUser();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/home" className="brand">
        <span className="brand-icon">▶</span> CineBook
      </Link>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/my-bookings">My Bookings</Link>
      </div>

      <div className="nav-user">
        <span>{user?.name || "Movie Lover"}</span>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;