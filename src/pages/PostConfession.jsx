import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Shared/Navbar";
import Footer from "../components/Shared/Footer";


const BG_GRADIENT = "linear-gradient(120deg, #232526 0%, #2c3e50 100%)";
const CARD_BG = "#27272a";
const ACCENT = "#a21caf";
const BTN = "#a21caf";
const TEXT = "#f1f1f1";

const PostConfession = () => {
  const [content, setContent] = useState("");
  const [msg, setMsg] = useState("");
  const [confessions, setConfessions] = useState([]);
  const [editId, setEditId] = useState(null); 
  const navigate = useNavigate();

  
  useEffect(() => {
    fetch("/api/confessions")
      .then((res) => res.json())
      .then(setConfessions)
      .catch(() => setConfessions([]));
  }, []);

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!content.trim()) return;

    try {
      if (editId) {
        const token = localStorage.getItem(`token_${editId}`);
        const res = await fetch(`/api/confessions/${editId}?token=${token}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content }),
        });

        if (res.ok) {
          const updated = await res.json();
          setConfessions((prev) =>
            prev.map((c) => (c.id === editId ? updated : c))
          );
          setMsg("Confession updated!");
          setEditId(null);
          setContent("");
        } else {
          setMsg("Failed to update.");
        }
      } else {
        const res = await fetch("/api/confessions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content }),
        });

        if (res.ok) {
          const data = await res.json();
          localStorage.setItem(`token_${data.id}`, data.token);
          setConfessions([data, ...confessions]);
          setMsg("Confession posted!");
          setContent("");
        } else {
          setMsg("Failed to post.");
        }
      }
    } catch {
      setMsg("Network error.");
    }
  };

  
  const handleDelete = async (id) => {
    const token = localStorage.getItem(`token_${id}`);
    if (!token) return alert("You don't have permission to delete this.");
    if (!window.confirm("Are you sure you want to delete this?")) return;

    try {
      const res = await fetch(`/api/confessions/${id}?token=${token}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setConfessions(confessions.filter((c) => c.id !== id));
      } else {
        alert("Failed to delete.");
      }
    } catch {
      alert("Network error.");
    }
  };

  
  const handleEdit = (c) => {
    setEditId(c.id);
    setContent(c.content);
    setMsg("Editing your confession...");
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
          padding: "2rem 1rem",
        }}
      >
        
        <form
          className="p-4 rounded shadow mb-4"
          style={{
            maxWidth: 500,
            width: "100%",
            background: CARD_BG,
            borderRadius: 18,
            color: "#fff",
          }}
          onSubmit={handleSubmit}
        >
          <h2
            className="mb-4 fw-bold text-center"
            style={{ color: ACCENT, letterSpacing: 2 }}
          >
            {editId ? "Edit Confession" : "Post a Confession"}
          </h2>
          <div className="mb-3">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Your confession..."
              required
              rows={4}
              className="form-control"
              style={{
                fontSize: 16,
                letterSpacing: 1,
                background: "#18181b",
                color: "#fff",
                borderColor: ACCENT,
              }}
            />
          </div>
          <div className="d-flex justify-content-between gap-2">
            <button
              type="submit"
              className="btn w-100 fw-bold"
              style={{
                background: BTN,
                color: "#fff",
                borderRadius: 8,
                fontSize: 16,
                letterSpacing: 1,
                border: "none",
              }}
            >
              {editId ? "Update" : "Post"}
            </button>
            {editId && (
              <button
                type="button"
                className="btn btn-secondary w-50"
                onClick={() => {
                  setEditId(null);
                  setContent("");
                  setMsg("");
                }}
              >
                Cancel
              </button>
            )}
          </div>

          {msg && (
            <div
              className="alert mt-3 text-center"
              style={{
                background: "#18181b",
                color: ACCENT,
                border: "none",
                fontWeight: 600,
              }}
            >
              {msg}
            </div>
          )}
        </form>

        {/* List of confessions */}
        <div
          className="w-100"
          style={{
            maxWidth: 700,
            color: TEXT,
          }}
        >
          <h3
            className="text-center fw-bold mb-3"
            style={{ color: ACCENT, letterSpacing: 1 }}
          >
            Your & Recent Confessions
          </h3>

          {confessions.map((c) => (
            <div
              key={c.id}
              className="card mb-3 p-3"
              style={{ background: CARD_BG, color: TEXT }}
            >
              <p>{c.content}</p>

              {localStorage.getItem(`token_${c.id}`) && (
                <div className="mt-2 d-flex justify-content-between">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleEdit(c)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(c.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PostConfession;
