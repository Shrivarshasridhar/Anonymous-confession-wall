
import axios from '../utils/api';

export const register = async (username, password) => {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
};

export const login = async (username, password) => {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
};

export const loginUser = async (username, password) => {
  try {
    const res = await axios.post('/auth/login', { username, password }, { withCredentials: true });
    return { success: true, user: res.data.user };
  } catch (err) {
    return { success: false, message: err.response?.data?.message || 'Login failed' };
  }
};

export const logoutUser = async () => {
  try {
    await axios.post('/auth/logout', {}, { withCredentials: true });
  } catch (err) {
    console.error('Logout failed', err);
  }
};

export const checkAuthStatus = async () => {
  try {
    const res = await axios.get('/auth/status', { withCredentials: true });
    return { authenticated: true, user: res.data.user };
  } catch (err) {
    return { authenticated: false };
  }
};
