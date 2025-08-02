const BASE_URL = "/api";

export const getComments = async (confessionId) => {
  const res = await fetch(`${BASE_URL}/confessions/${confessionId}/comments`);
  if (!res.ok) throw new Error("Failed to fetch comments");
  return res.json();
};

export const addComment = async (confessionId, text) => {
  const res = await fetch(`${BASE_URL}/confessions/${confessionId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }), 
  });
  if (!res.ok) throw new Error("Failed to post comment");
  return res.json(); 
};
