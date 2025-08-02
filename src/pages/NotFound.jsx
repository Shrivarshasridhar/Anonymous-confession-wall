import React from "react";
import Navbar from "../components/Shared/Navbar";
import Footer from "../components/Shared/Footer";

const BG_GRADIENT = "linear-gradient(120deg, #232526 0%, #2c3e50 100%)";
const CARD_BG = "#27272a";
const ACCENT = "#a21caf";

const NotFound = () => (
  <>
    <Navbar />
    <main
      className="d-flex flex-column justify-content-center align-items-center"
      style={{
        minHeight: "80vh",
        width: "100vw",
        background: BG_GRADIENT,
        padding: 0,
        margin: 0,
      }}
    >
      <div
        className="shadow-lg"
        style={{
          background: CARD_BG,
          borderRadius: 18,
          padding: "2.5rem 2rem",
          maxWidth: 420,
          width: "95%",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: ACCENT, fontWeight: 700, letterSpacing: 2 }}>
          404 - Page Not Found
        </h2>
        <p style={{ color: "#fff", fontSize: 17, marginTop: 12 }}>
          The page you are looking for does not exist.
        </p>
      </div>
    </main>
    <Footer />
  </>
);

export default NotFound;
