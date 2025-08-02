import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Shared/Navbar";
import Footer from "../components/Shared/Footer";
import Comments from "./Comments";

const BG_GRADIENT = "linear-gradient(120deg, #232526 0%, #2c3e50 100%)";
const CARD_BG = "#27272a";
const TEXT_COLOR = "#f1f1f1";
const ACCENT = "#a21caf";
const BTN_BG = "#1f1f1f";

const ConfessionDetail = () => {
  const { id } = useParams();
  const [confession, setConfession] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch(`/api/confessions/${id}`)
      .then((res) => res.json())
      .then(setConfession)
      .catch(() => setConfession(null));
  }, [id]);

  const handleReact = async (type) => {
    try {
      const res = await fetch(`/api/confessions/${id}/react?type=${type}`, {
        method: "POST",
      });
      if (res.ok) {
        setMsg("Reacted!");
        const updated = await fetch(`/api/confessions/${id}`).then((res) =>
          res.json()
        );
        setConfession(updated);
      } else {
        setMsg("Failed to react.");
      }
    } catch {
      setMsg("Network error.");
    }
  };

  if (!confession) {
    return (
      <div
        className="d-flex justify-content-center align-items-center vh-100"
        style={{ background: BG_GRADIENT }}
      >
        <h4 className="text-light">Loading...</h4>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main
        className="d-flex flex-column justify-content-center align-items-center py-5 px-2"
        style={{ background: BG_GRADIENT, minHeight: "85vh", width: "100vw" }}
      >
        <div
          className="shadow-lg"
          style={{
            background: CARD_BG,
            borderRadius: 20,
            padding: "2.5rem 2rem",
            maxWidth: 700,
            width: "100%",
            color: TEXT_COLOR,
          }}
        >
          <h2
            className="text-center fw-bold mb-4"
            style={{ color: ACCENT, letterSpacing: 1 }}
          >
            Confession
          </h2>

          <p className="fs-5 text-center" style={{ letterSpacing: 0.5 }}>
            {confession.content}
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
            <button
              className="btn fw-bold"
              style={{
                background: BTN_BG,
                color: ACCENT,
                border: `1px solid ${ACCENT}`,
                borderRadius: 8,
                padding: "0.5rem 1.2rem",
              }}
              onClick={() => handleReact("like")}
            >
              👍 {confession.likes}
            </button>

            <button
              className="btn fw-bold"
              style={{
                background: BTN_BG,
                color: ACCENT,
                border: `1px solid ${ACCENT}`,
                borderRadius: 8,
                padding: "0.5rem 1.2rem",
              }}
              onClick={() => handleReact("laugh")}
            >
              😂 {confession.laughs}
            </button>

            <button
              className="btn fw-bold"
              style={{
                background: BTN_BG,
                color: ACCENT,
                border: `1px solid ${ACCENT}`,
                borderRadius: 8,
                padding: "0.5rem 1.2rem",
              }}
              onClick={() => handleReact("sad")}
            >
              😢 {confession.sads}
            </button>
          </div>

          {msg && (
            <div
              className="text-center mt-3 py-2 rounded"
              style={{
                background: "#18181b",
                color: ACCENT,
                fontWeight: "bold",
              }}
            >
              {msg}
            </div>
          )}
        </div>

        <div className="w-100 mt-4" style={{ maxWidth: 700 }}>
          <Comments confessionId={id} />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ConfessionDetail;
