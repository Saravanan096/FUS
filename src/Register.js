import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";
import "./Login.js";

function Register() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    const username = e.target.username.value;
    const password = e.target.password.value;
    const confirm = e.target.confirm.value;

    if (username.includes(" ")) {
      setIsError(true);
      return setMessage("Username must not contain spaces");
    }

    if (!/^(?=.*\d).{6,}$/.test(password)) {
      setIsError(true);
      return setMessage(
        "Password must be at least 6 characters and include one number"
      );
    }

    if (password !== confirm) {
      setIsError(true);
      return setMessage("Passwords do not match");
    }

    try {
      const res = await fetch("https://backend-27qv.onrender.com/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setIsError(true);
        return setMessage(data.message || "Registration failed");
      }

      // ✅ SUCCESS
      setIsError(false);
      setMessage("Registered successfully! Redirecting to login...");

      setTimeout(() => navigate("/login"), 1200);

    } catch (err) {
      setIsError(true);
      setMessage("Server not responding");
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h1>Create Account</h1>
        <p className="register-subtitle">
          Secure your files with your own account
        </p>

        {message && (
          <p className={isError ? "error-text" : "success-text"}>
            {message}
          </p>
        )}

        <form onSubmit={handleRegister}>
          <input
            name="username"
            type="text"
            placeholder="Username (no spaces)"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
          />

          <input
            name="confirm"
            type="password"
            placeholder="Confirm Password"
            required
          />

          <button className="register-btn">Register</button>
        </form>

        <p className="login-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Sign In</span>
        </p>

        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

export default Register;
