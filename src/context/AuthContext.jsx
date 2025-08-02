import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => localStorage.getItem("username") || null);
  const [signedUp, setSignedUp] = useState(() => localStorage.getItem("signedUp") === "true");

  const login = (username) => {
    setUser(username);
    localStorage.setItem("username", username);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("username");
  };

  const markSignedUp = () => {
    setSignedUp(true);
    localStorage.setItem("signedUp", "true");
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUser(storedUser);
    setSignedUp(localStorage.getItem("signedUp") === "true");
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user, signedUp, markSignedUp }}>
      {children}
    </AuthContext.Provider>
  );
};
