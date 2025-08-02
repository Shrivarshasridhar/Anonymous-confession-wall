import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Confessions, { EditConfession } from "./pages/Confessions";
import ConfessionDetail from "./pages/ConfessionDetail";
import PostConfession from "./pages/PostConfession";
import NotFound from "./pages/NotFound";
import Register from "./components/Auth/Register";
import Login from "./components/Auth/Login";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import ProtectedRoute from "./components/shared/ProtectedRoute";

function AppRoutes() {
  const { signedUp, isLoggedIn } = useContext(AuthContext);

  return (
    <Routes>
      <Route
        path="/register"
        element={
          isLoggedIn ? (
            <Navigate to="/" replace />
          ) : (
            <Register />
          )
        }
      />
      <Route
        path="/login"
        element={
          !signedUp ? (
            <Navigate to="/register" replace />
          ) : isLoggedIn ? (
            <Navigate to="/" replace />
          ) : (
            <Login />
          )
        }
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/confessions"
        element={
          <ProtectedRoute>
            <Confessions />
          </ProtectedRoute>
        }
      />
      <Route
        path="/confessions/:id"
        element={
          <ProtectedRoute>
            <ConfessionDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/post"
        element={
          <ProtectedRoute>
            <PostConfession />
          </ProtectedRoute>
        }
      />
      <Route
        path="*"
        element={<Navigate to={signedUp ? "/login" : "/register"} replace />}
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
