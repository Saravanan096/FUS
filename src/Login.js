import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleLogin = async () => {
    setMessage("");

    if (!username.trim() || !password.trim()) {
      setIsError(true);
      setMessage("Please enter username and password");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("https://backend-27qv.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setIsError(true);
        setMessage(data.message || "Login failed");
        return;
      }

      // ✅ SUCCESS
      localStorage.setItem(
        "user",
        JSON.stringify({ username: data.username })
      );

      setIsError(false);
      setMessage("Login successful! Redirecting...");

      setTimeout(() => navigate("/"), 1000);

    } catch (err) {
      setIsError(true);
      setMessage("Server not responding. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div
        className="login-left"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/images/login2.avif)`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "contain"
        }}
      />

      <div className="login-right">
        <div className="login-card">
          <h1>Hello!</h1>
          <p className="login-subtitle">Sign in to continue</p>

          {message && (
            <p className={isError ? "error-text" : "success-text"}>
              {message}
            </p>
          )}

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="register-text">
            New user?{" "}
            <span onClick={() => navigate("/register")}>Register</span>
          </p>

          <button className="back-btn" onClick={() => navigate("/")}>
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
