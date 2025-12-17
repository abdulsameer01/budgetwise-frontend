import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

import signupLeftImg from "../assets/signupimage2.png";
import signupIcon from "../assets/signupimage.png";

import { signupUser } from "../services/authService";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!agree) {
      setError("Please agree to Terms & Conditions");
      return;
    }

    try {
      setLoading(true);
      await signupUser(email, password, name);

      // ✅ DO NOT FORCE NAVIGATION HERE
      // Auth state listener will handle redirect
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };


  return (
    <div
      className="login-wrapper"
      style={{ backgroundImage: `url(${signupLeftImg})` }}
    >
      <div className="illustration-panel">
        <img src={signupLeftImg} alt="Signup" className="side-illustration" />
      </div>

      <div className="form-panel">
        <div className="blurred-card">
          <div className="login-header">
            <img src={signupIcon} alt="Signup Icon" className="login-icon" />
            <h3>Create Account</h3>
          </div>

          <p className="subtitle">Join us & start your journey.</p>
          {error && <p className="error-message">{error}</p>}

          <form onSubmit={handleSignup}>
            <div className="input-group">
              <span className="input-icon">👤</span>
              <input
                type="text"
                placeholder="User Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="input-group">
              <span className="input-icon">📧</span>
              <input
                type="email"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <span className="input-icon">🔑</span>
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <label className="secondary-links">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              I agree to the <Link to="/terms">Terms & Conditions</Link>
            </label>

            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? "Creating Account..." : "Sign Up"}
            </button>

            <div className="secondary-links">
              <p>
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;

