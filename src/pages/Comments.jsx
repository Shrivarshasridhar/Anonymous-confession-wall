import React, { useEffect, useState } from "react";
import { getComments, addComment } from "../services/commentService";

const ACCENT = "#a21caf";
const ACCENT_LIGHT = "#18181b";
const BTN = "#a21caf";
const CARD_BG = "#27272a";
const TEXT = "#fff";

const Comments = ({ confessionId }) => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");

  const loadComments = async () => {
    try {
      const allComments = await getComments(confessionId);
      setComments(allComments);
    } catch {
      setComments([]);
    }
  };

  useEffect(() => {
    loadComments();
  }, [confessionId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setMsg("");

    try {
      await addComment(confessionId, text);
      setText("");
      await loadComments();
      setMsg("Comment added!");
    } catch {
      setMsg("Failed to add comment.");
    }
  };

  return (
    <section className="mt-4">
      <h4
        className="mb-3 fw-bold"
        style={{
          color: ACCENT,
          letterSpacing: 1,
          textShadow: "0 1px 0 #18181b, 0 2px 8px #27272a",
        }}
      >
        Comments
      </h4>

      <form className="mb-3 d-flex gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control"
          placeholder="Add a comment..."
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            borderColor: ACCENT,
            background: ACCENT_LIGHT,
            color: TEXT,
          }}
        />
        <button
          type="submit"
          className="fw-bold"
          style={{
            background: BTN,
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.5rem 1.2rem",
            letterSpacing: 1,
          }}
        >
          Post
        </button>
      </form>

      {msg && (
        <div
          className="alert py-1 text-center"
          style={{
            background: CARD_BG,
            color: ACCENT,
            border: "none",
            fontWeight: 600,
            letterSpacing: 1,
          }}
        >
          {msg}
        </div>
      )}

      <ul className="list-group">
        {comments.map((c) => (
          <li
            key={c.id}
            className="list-group-item d-flex justify-content-between align-items-center"
            style={{
              background: CARD_BG,
              borderColor: ACCENT,
              color: TEXT,
            }}
          >
            <span style={{ fontWeight: 500 }}>{c.text}</span>
            <small style={{ color: ACCENT }}>
              {new Date(c.createdAt).toLocaleString()}
            </small>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Comments;
