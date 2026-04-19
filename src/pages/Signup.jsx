import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AlertMessage, LoadingSpinner, SkillsInput } from "../components";
import { allSkills } from "../data/mockData";

const branches = ["Computer Science", "Information Technology", "Electronics & Communication", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "MCA", "MBA", "Other"];
const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

export default function Signup() {
  const [form, setForm] = useState({
    name: "", email: "", branch: "", semester: "", password: "", bio: "", skills: [],
  });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const { signup, loading } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !form.email.includes("@")) e.email = "Valid email required";
    if (!form.branch) e.branch = "Select your branch";
    if (!form.semester) e.semester = "Select semester";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (form.skills.length === 0) e.skills = "Add at least one skill";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    const ok = await signup(form);
    if (ok) {
      setAlert({ type: "success", msg: "Account created! Redirecting..." });
      setTimeout(() => navigate("/dashboard"), 1200);
    }
  };

  const F = ({ label, name, type = "text", placeholder, children }) => (
    <div className="mb-3">
      <label className="cc-label">{label}</label>
      {children || (
        <input
          type={type}
          className={`cc-input form-control ${errors[name] ? "is-invalid" : ""}`}
          placeholder={placeholder}
          value={form[name]}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        />
      )}
      {errors[name] && <div style={{ color: "#ff6b6b", fontSize: "0.78rem", marginTop: 4 }}>{errors[name]}</div>}
    </div>
  );

  return (
    <div className="auth-page" style={{ alignItems: "flex-start", paddingTop: 60 }}>
      <div className="hero-orb hero-orb-1" style={{ opacity: 0.3 }} />
      <div className="hero-grid-bg" style={{ opacity: 0.2 }} />

      <div className="auth-card" style={{ maxWidth: 560 }}>
        <div className="text-center mb-4">
          <Link to="/" className="cc-brand" style={{ fontSize: "1.5rem" }}>Code<span>Collab</span></Link>
          <h2 style={{ marginTop: 20 }}>Create your account</h2>
          <p style={{ color: "var(--cc-muted)", fontSize: "0.88rem" }}>Start collaborating with talented students</p>
        </div>

        {alert && <AlertMessage type={alert.type} message={alert.msg} />}

        {/* Google button */}
        <button
          className="btn-google d-flex align-items-center justify-content-center gap-2 mb-3"
          onClick={() => alert("Google Sign-Up coming soon!")}
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width={18} alt="Google" />
          Sign up with Google
        </button>

        <div className="divider-text">or create account with email</div>

        <form onSubmit={handleSubmit}>
          <F label="Full Name" name="name" placeholder="Prince Kumar" />
          <F label="College Email" name="email" type="email" placeholder="rincekumar1@gmail.com" />

          <div className="row">
            <div className="col-8">
              <F label="Branch" name="branch">
                <select
                  className={`cc-select form-control ${errors.branch ? "is-invalid" : ""}`}
                  value={form.branch}
                  onChange={(e) => setForm({ ...form, branch: e.target.value })}
                >
                  <option value="">Select branch</option>
                  {branches.map(b => <option key={b}>{b}</option>)}
                </select>
              </F>
            </div>
            <div className="col-4">
              <F label="Semester" name="semester">
                <select
                  className={`cc-select form-control ${errors.semester ? "is-invalid" : ""}`}
                  value={form.semester}
                  onChange={(e) => setForm({ ...form, semester: e.target.value })}
                >
                  <option value="">Sem</option>
                  {semesters.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </F>
            </div>
          </div>

          <F label="Password" name="password" type="password" placeholder="Min. 6 characters" />

          <div className="mb-3">
            <label className="cc-label">Your Skills</label>
            <SkillsInput
              selected={form.skills}
              onChange={(s) => setForm({ ...form, skills: s })}
              allSkills={allSkills}
              placeholder="Type to search skills..."
            />
            {errors.skills && <div style={{ color: "#ff6b6b", fontSize: "0.78rem", marginTop: 4 }}>{errors.skills}</div>}
          </div>

          <div className="mb-4">
            <label className="cc-label">Bio <span style={{ color: "var(--cc-muted)", fontWeight: 400 }}>(optional)</span></label>
            <textarea
              className="cc-input form-control"
              rows={3}
              placeholder="Tell others what you're passionate about building..."
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
            />
          </div>

          <button type="submit" className="btn-cc-primary" disabled={loading}>
            {loading ? <LoadingSpinner text="Creating account..." /> : "Create Account →"}
          </button>
        </form>

        <p className="text-center mt-3" style={{ fontSize: "0.85rem", color: "var(--cc-muted)" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#6c63ff", textDecoration: "none", fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
