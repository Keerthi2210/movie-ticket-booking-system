import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const registeredUser = JSON.parse(
      localStorage.getItem("registeredUser") || "null"
    );

    if (
      registeredUser &&
      registeredUser.email === email &&
      registeredUser.password === password
    ) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: registeredUser.name,
          email: registeredUser.email,
        })
      );

      navigate("/home");
      return;
    }

    setError("Account not found. Please register first.");
  }

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <Link to="/login" className="brand auth-brand">
          <span className="brand-icon">▶</span> CineBook
        </Link>

        <div className="auth-heading">
          <p className="eyebrow">YOUR NEXT MOVIE NIGHT STARTS HERE</p>
          <h1>Welcome back.</h1>
          <p>Sign in to discover movies and book your tickets.</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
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
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="primary-btn">
            Sign In
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Create account</Link>
        </p>
      </div>

      <div className="auth-visual">
        <div className="auth-visual-content">
          <span className="eyebrow">BIG STORIES. BIG SCREEN.</span>
          <h2>Make every movie night memorable.</h2>
          <p>Find your next favourite film and save your seat.</p>
        </div>
      </div>
    </div>
  );
}

export default Login;