import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import Navbar from "../components/Shared/Navbar";
import Footer from "../components/Shared/Footer";

const PRIMARY = "#18181b";
const ACCENT = "#a21caf";
const BG_GRADIENT = "linear-gradient(120deg, #232526 0%, #2c3e50 100%)";
const CARD_BG = "#27272a";

const Confessions = () => {
  const [confessions, setConfessions] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetch("/api/confessions")
      .then((res) => res.json())
      .then(setConfessions)
      .catch(() => setConfessions([]));
  }, [location]);

  const handleDelete = async (id) => {
    const token = localStorage.getItem(`token_${id}`);
    if (!token) return alert("You are not authorized to delete this post.");

    const res = await fetch(`/api/confessions/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      setConfessions((prev) => prev.filter((c) => c.id !== id));
    } else {
      alert("Failed to delete confession.");
    }
  };

  return (
    <>
      <Navbar />
      <main
        className="d-flex flex-column align-items-center"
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
            padding: "2rem 1.5rem",
            maxWidth: 600,
            width: "95%",
            color: "#fff",
          }}
        >
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 style={{ color: ACCENT, fontWeight: 700, letterSpacing: 1 }}>
              All Confessions
            </h2>
            <Link to="/post" className="btn btn-success fw-bold">
              + Post a Confession
            </Link>
          </div>

          <div className="row g-4">
            {confessions.map((c) => (
              <div className="col-md-6" key={c.id}>
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <Link to={`/confessions/${c.id}`} className="text-decoration-none">
                      <p className="card-text" style={{ fontSize: 18, color: "#222" }}>
                        {c.content}
                      </p>
                    </Link>
                  </div>
                  <div className="card-footer bg-white">
                    <div className="d-flex justify-content-between align-items-center">
                      <span>
                        <span className="badge bg-primary me-2">👍 {c.likes}</span>
                        <span className="badge bg-warning text-dark me-2">😂 {c.laughs}</span>
                        <span className="badge bg-info text-dark">😢 {c.sads}</span>
                      </span>
                      <small className="text-muted">
                        {c.createdAt && new Date(c.createdAt).toLocaleString()}
                      </small>
                    </div>

                    
                    {localStorage.getItem(`token_${c.id}`) && (
                      <div className="mt-2 d-flex justify-content-between">
                        <Link
                          to={`/edit/${c.id}`}
                          className="btn btn-sm btn-outline-primary"
                        >
                          ✏️ Edit
                        </Link>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(c.id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};


export const EditConfession = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch(`/api/confessions/${id}`)
      .then((res) => res.json())
      .then((data) => setContent(data.content));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem(`token_${id}`);
    if (!token) return alert("You are not authorized to edit this post.");

    const res = await fetch(`/api/confessions/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content }),
    });

    if (res.ok) {
      navigate("/confessions");
    } else {
      alert("Failed to update confession.");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Edit Confession</h2>
      <form onSubmit={handleUpdate}>
        <textarea
          className="form-control mb-3"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="4"
        />
        <button type="submit" className="btn btn-primary">
          Update
        </button>
      </form>
    </div>
  );
};

export default Confessions;
