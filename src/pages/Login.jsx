import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const successMessage = location.state?.message || "";

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/login", {
        email: email.trim(),
        password,
      });

      if (res.data?.user) {
        localStorage.setItem("netflix_user", JSON.stringify(res.data.user));
      }

      navigate("/home");
    } catch (err) {
      if (!err.response) {
        setError("Cannot reach server. Make sure the backend is running on port 5000.");
      } else {
        setError(err.response?.data?.message || "Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-det">
      <header className="auth-topbar">
        <Link to="/home" className="auth-brand">
          NETFLIX
        </Link>
      </header>

      <form className="details" onSubmit={handleLogin}>
        <h1>Sign In</h1>
        <p className="auth-subtitle">Welcome back! Sign in to continue watching.</p>

        {successMessage && <p className="auth-success">{successMessage}</p>}
        {error && <p className="auth-error">{error}</p>}

        <div className="input-group">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="login-password">Password</label>
          <div className="password-wrap">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button type="submit" className="auth-submit-btn" disabled={loading}>
          {loading ? "Signing In..." : "Sign In"}
        </button>

        <p className="auth-switch">
          New to Netflix? <Link to="/signup">Sign up now</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
