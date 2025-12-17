import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

import bgIllustration from "../assets/bg-illustration.png";
import securityImg from "../assets/security-icon.png";

import { loginUser } from "../services/authService";
import { auth } from "../services/firebase";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (auth.currentUser) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await loginUser(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="login-wrapper"
      style={{ backgroundImage: `url(${bgIllustration})` }}
    >
      <div className="illustration-panel">
        <img
          src={bgIllustration}
          alt="illustration"
          className="side-illustration"
        />
        <h2>Your Financial Journey Continues</h2>
        <p>One login away from your financial growth.</p>
      </div>

      <div className="form-panel">
        <div className="login-card blurred-card">
          <div className="login-header">
            <img src={securityImg} alt="secure" className="login-icon" />
            <h3>Welcome Back</h3>
          </div>

          <p className="subtitle">Sign in to continue your journey.</p>
          {error && <p className="error-message">{error}</p>}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <span className="input-icon">📧</span>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <span className="input-icon">🔒</span>
              <input
                type="password"
                placeholder="Password"
                value={password}
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button className="login-btn" disabled={loading}>
              {loading ? "Logging In..." : "Log In"}
            </button>
          </form>

          <div className="secondary-links">
            <p>
              Don’t have an account? <Link to="/signup">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
