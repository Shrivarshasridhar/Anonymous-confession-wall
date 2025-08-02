// src/utils/api.js
const API_BASE = '/api';

export const apiFetch = async (endpoint, options = {}) => {
  const res = await fetch(`${API_BASE}${endpoint}`, options);
  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || 'API error');
  }
  
  try {
    return await res.json();
  } catch {
    return await res.text();
  }
};
