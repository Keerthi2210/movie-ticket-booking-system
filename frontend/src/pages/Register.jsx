import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleRegister(event) {
    event.preventDefault();

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    const existingUser = JSON.parse(
      localStorage.getItem("registeredUser") || "null"
    );

    if (existingUser?.email === email) {
      setError("An account with this email already exists.");
      return;
    }

    localStorage.setItem(
      "registeredUser",
      JSON.stringify({ name, email, password })
    );

    navigate("/login");
  }

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <Link to="/login" className="brand auth-brand">
          <span className="brand-icon">▶</span> CineBook
        </Link>

        <div className="auth-heading">
          <p className="eyebrow">JOIN THE MOVIE EXPERIENCE</p>
          <h1>Create account.</h1>
          <p>Sign up to explore movies and book your seats.</p>
        </div>

        <form onSubmit={handleRegister} className="auth-form">
          <label>Full name</label>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label>Email address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="primary-btn">
            Create Account
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>

      <div className="auth-visual">
        <div className="auth-visual-content">
          <span className="eyebrow">YOUR SEAT IS WAITING</span>
          <h2>One account. Endless stories.</h2>
          <p>Discover films worth watching on the big screen.</p>
        </div>
      </div>
    </div>
  );
}

export default Register;