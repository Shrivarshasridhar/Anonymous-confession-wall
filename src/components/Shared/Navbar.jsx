import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";


const NAV_BG = "#18181b";
const ACCENT = "#a21caf";
const BTN = "#a21caf";

const Navbar = () => {
  const { isLoggedIn, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm"
      style={{
        background: NAV_BG,
        marginBottom: 24,
        borderBottom: `2px solid ${ACCENT}`,
      }}
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold"
          to="/"
          style={{
            color: ACCENT,
            letterSpacing: 2,
            fontSize: 22,
          }}
        >
          AnonWall
        </Link>
        <div>
          <Link className="nav-link d-inline px-2" to="/confessions" style={{ color: "#fff" }}>
            Confessions
          </Link>
          {isLoggedIn ? (
            <button
              className="btn btn-sm ms-2"
              style={{
                background: BTN,
                color: "#fff",
                borderRadius: 6,
                border: "none",
                fontWeight: 600,
              }}
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <>
              <Link className="nav-link d-inline px-2" to="/login" style={{ color: "#fff" }}>
                Login
              </Link>
              <Link className="nav-link d-inline px-2" to="/register" style={{ color: "#fff" }}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
