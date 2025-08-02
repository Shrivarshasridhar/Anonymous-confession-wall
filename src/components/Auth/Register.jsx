import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";


const PRIMARY = "#18181b";
const ACCENT = "#a21caf";
const BG_GRADIENT = "linear-gradient(120deg, #232526 0%, #2c3e50 100%)";
const CARD_BG = "#27272a";
const BTN = "#a21caf";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const { markSignedUp } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      setMsg(data.token || "Registration failed");
      if (res.ok && data.token && data.token.includes("Registered")) {
        markSignedUp();
        setTimeout(() => navigate("/login"), 1000);
      }
    } catch {
      setMsg("Network error");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: BG_GRADIENT,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "1rem",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="shadow-lg"
        style={{
          background: CARD_BG,
          borderRadius: 20,
          padding: "2.5rem 2rem",
          width: "100%",
          maxWidth: 420,
          borderTop: `6px solid ${BTN}`,
        }}
      >
        <div className="text-center mb-4">
          <span
            style={{
              fontSize: 40,
              color: ACCENT,
              fontWeight: 700,
              textShadow: "0 2px 8px #18181b",
              display: "block",
              marginBottom: 10,
            }}
          >
            📝
          </span>
          <h2
            className="fw-bold"
            style={{
              color: "#fff",
              letterSpacing: 2,
              fontSize: 30,
              marginBottom: 0,
            }}
          >
            Create Account
          </h2>
          <div style={{ color: ACCENT, fontWeight: 500, fontSize: 16 }}>
            Join the Anonymous Confession Wall
          </div>
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{
              background: PRIMARY,
              color: "#fff",
              borderColor: ACCENT,
              letterSpacing: 1,
            }}
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            className="form-control form-control-lg"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              background: PRIMARY,
              color: "#fff",
              borderColor: ACCENT,
              letterSpacing: 1,
            }}
          />
        </div>

        <button
          type="submit"
          className="btn w-100 fw-bold"
          style={{
            background: BTN,
            color: "#fff",
            letterSpacing: 1,
            fontSize: 18,
            border: "none",
            borderRadius: 8,
            padding: "0.6rem",
            boxShadow: "0 2px 8px #18181b",
            transition: "background 0.2s",
          }}
        >
          Register
        </button>

        {msg && (
          <div
            className="alert mt-3 text-center"
            style={{
              background: "#18181b",
              color: ACCENT,
              fontWeight: 600,
              border: "none",
            }}
          >
            {msg}
          </div>
        )}

        <div className="mt-4 text-center">
          <span style={{ color: ACCENT, fontWeight: 500 }}>
            Already registered?
          </span>
          <button
            type="button"
            className="btn btn-link"
            onClick={() => navigate("/login")}
            style={{
              color: BTN,
              fontWeight: 600,
              textDecoration: "underline",
              marginLeft: 6,
            }}
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;
