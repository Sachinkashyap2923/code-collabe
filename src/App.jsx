import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./components";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import CreateProject from "./pages/CreateProject";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import ProjectDetails from "./pages/ProjectDetails";

export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected routes */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
      <Route path="/project/:id" element={<ProtectedRoute><ProjectDetails /></ProtectedRoute>} />
      <Route path="/create-project" element={<ProtectedRoute><CreateProject /></ProtectedRoute>} />
      <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      {/* 404 fallback */}
      <Route path="*" element={
        <div style={{ minHeight: "100vh", background: "var(--cc-bg)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: "5rem" }}>404</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", color: "white" }}>Page not found</h2>
          <a href="/login" style={{ color: "#6c63ff" }}>← Go home</a>
        </div>
      } />
    </Routes>
  );
}
