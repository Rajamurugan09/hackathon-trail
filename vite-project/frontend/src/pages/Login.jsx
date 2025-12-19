import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { validateUsername, validatePassword } from "../utils/validators";
import logo from "../assets/logo.svg";
import "../styles/globals.css";
import { useSnackbar } from "notistack";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, isAuthenticated } = useApp();
  const navigate = useNavigate();


  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setError(validatePassword(value));
  };
  const { enqueueSnackbar } = useSnackbar();
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    if (username.length < 3) {
      setError("Username/Email must be at least 3 characters");
      return;
    }
    const result = await login(username, password);

    if (result.success) {
      enqueueSnackbar("Login Successful!", { variant: "success" });
      setTimeout(() => navigate("/"), 1000);
    } else {
      enqueueSnackbar("Login Failed. Try again", { variant: "error" });
    }
  };

  return (
    <div className="login-container">
      <div className="login-orb-bg"></div>

      <div className="login-card">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div>
            <img
              src={logo}
              alt="AssistHub Logo"
              style={{
                width: "8rem",
                height: "8rem",
              }}
            />
          </div>
        </div>

        <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "8px" }}>
          Welcome Back
        </h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "32px" }}>
          Sign in to access your AI Assistant
        </p>

        <form onSubmit={handleLogin} style={{ textAlign: "left" }}>
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "0.9rem",
                fontWeight: 500,
              }}
            >
              Username / Email
            </label>
            <input
              type="text"
              className="input-base"
              placeholder="e.g. user@gmail.com"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <label style={{ fontSize: "0.9rem", fontWeight: 500 }}>
                Password
              </label>
            </div>
            <input
              type="password"
              className="input-base"
              placeholder="••••••••"
              value={password}
              onChange={handlePasswordChange}
            />
          </div>

          {error && (
            <p
              style={{
                color: "#ef4444",
                fontSize: "0.9rem",
                marginBottom: "16px",
                textAlign: "center",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: "14px" }}
          >
            Login
          </button>
        </form>

        <p
          style={{
            marginTop: "24px",
            fontSize: "0.9rem",
            color: "var(--text-tertiary)",
          }}
        >
          Don't have an account?{" "}
          <span
            style={{
              color: "#41B3A2",
              fontWeight: 600,
              cursor: "pointer",
            }}
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
