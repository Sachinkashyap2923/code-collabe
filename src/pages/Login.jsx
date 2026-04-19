import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AlertMessage, LoadingSpinner } from "../components";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    const ok = await login(form.email, form.password);
    if (ok) navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Brand */}
        <div className="text-center mb-4">
          <Link to="/" className="cc-brand" style={{ fontSize: "1.6rem" }}>Code<span>Collab</span></Link>
          <h2 style={{ marginTop: 20 }}>Welcome back</h2>
          <p style={{ color: "var(--cc-muted)", fontSize: "0.9rem" }}>
            Sign in to find your next project team
          </p>
        </div>

        <AlertMessage type="error" message={error} onClose={() => setError("")} />

        {/* Google button */}
        <button
          className="btn-google d-flex align-items-center justify-content-center gap-2 mb-3"
          onClick={() => alert("Google Sign-In coming soon!")}
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width={18} alt="Google" />
          Sign in with Google
        </button>

        <div className="divider-text">or sign in with email</div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="cc-label">Email address</label>
            <div className="position-relative">
              <FiMail style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--cc-muted)" }} />
              <input
                type="email"
                className="cc-input form-control"
                placeholder="      prince@gmail.com"
                style={{ paddingLeft: "42px !important" }}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="cc-label">Password</label>
            <div className="position-relative">
              <FiLock style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--cc-muted)" }} />
              <input
                type={showPass ? "text" : "password"}
                className="cc-input form-control"
                placeholder="        Enter your password"
                style={{ paddingLeft: "42px !important", paddingRight: "42px !important" }}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--cc-muted)", cursor: "pointer" }}
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
            <div className="text-end mt-1">
              <a href="#" style={{ fontSize: "0.8rem", color: "#6c63ff", textDecoration: "none" }}>Forgot password?</a>
            </div>
          </div>

          <button type="submit" className="btn-cc-primary" disabled={loading}>
            {loading ? <LoadingSpinner text="Signing in..." /> : "Sign In"}
          </button>
        </form>

        <p className="text-center mt-4" style={{ fontSize: "0.88rem", color: "var(--cc-muted)" }}>
          New to CodeCollab?{" "}
          <Link to="/signup" style={{ color: "#6c63ff", textDecoration: "none", fontWeight: 600 }}>
            Create an account
          </Link>
        </p>

        <p className="text-center mt-2" style={{ fontSize: "0.75rem", color: "var(--cc-muted)" }}>
          Demo: any email + any password works ✨
        </p>
      </div>
    </div>
  );
}
