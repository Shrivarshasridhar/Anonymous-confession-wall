import React from "react";
import Footer from "../components/Shared/Footer";
import Navbar from "../components/Shared/Navbar";


const PRIMARY = "#18181b"; 
const ACCENT = "#a21caf";  
const BG_GRADIENT = "linear-gradient(120deg, #232526 0%, #2c3e50 100%)";
const CARD_BG = "#27272a";
const BTN1 = "#a21caf";
const BTN2 = "#14b8a6";

const Home = () => (
  <>
    <Navbar />
    <main
      className="d-flex flex-column justify-content-center align-items-center"
      style={{
        minHeight: "85vh",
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
          borderRadius: 20,
          padding: "2.5rem 2rem",
          maxWidth: 440,
          width: "95%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            background: ACCENT,
            borderRadius: "50%",
            width: 70,
            height: 70,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 20,
          }}
        >
          <img
            src="https://img.icons8.com/ios-filled/60/ffffff/anonymous-mask.png"
            alt="Anonymous Logo"
            style={{ width: 40, height: 40 }}
          />
        </div>
        <h1
          className="fw-bold mb-3 text-center"
          style={{
            color: "#fff",
            letterSpacing: 2,
            fontSize: 30,
          }}
        >
          Welcome to the Confession Wall
        </h1>
        <p
          className="mb-4 text-center"
          style={{
            color: ACCENT,
            fontWeight: 500,
            fontSize: 17,
            letterSpacing: 0.5,
          }}
        >
          Express yourself freely and anonymously.<br />
          Read, relate, and post your own confessions.
        </p>
        <div className="d-flex flex-column gap-3 w-100 justify-content-center mt-2">
          <a
            href="/confessions"
            className="btn fw-bold"
            style={{
              background: BTN1,
              color: "#fff",
              borderRadius: 8,
              fontSize: 16,
              letterSpacing: 1,
              padding: "0.6rem 1.5rem",
              border: "none",
            }}
          >
            View Confessions
          </a>
          <a
            href="/post"
            className="btn fw-bold"
            style={{
              background: BTN2,
              color: "#fff",
              borderRadius: 8,
              fontSize: 16,
              letterSpacing: 1,
              padding: "0.6rem 1.5rem",
              border: "none",
            }}
          >
            Post a Confession
          </a>
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default Home;
