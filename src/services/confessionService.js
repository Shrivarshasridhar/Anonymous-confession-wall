export const getAllConfessions = async () => {
  const res = await fetch("/api/confessions");
  return res.json();
};

export const getConfessionById = async (id) => {
  const res = await fetch(`/api/confessions/${id}`);
  return res.json();
};

export const postConfession = async (content) => {
  const res = await fetch("/api/confessions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  return res.json();
};

export const reactToConfession = async (id, type) => {
  const res = await fetch(`/api/confessions/${id}/react?type=${type}`, {
    method: "POST",
  });
  return res.json();
};
