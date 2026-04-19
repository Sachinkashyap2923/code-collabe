import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar, AlertMessage, LoadingSpinner, SkillsInput } from "../components";
import { allSkills, categories } from "../data/mockData";
import { FiArrowLeft } from "react-icons/fi";

export default function CreateProject() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", description: "", requiredSkills: [], teamSize: 3,
    deadline: "", category: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Project title is required";
    if (!form.description.trim() || form.description.length < 30) e.description = "Description must be at least 30 characters";
    if (form.requiredSkills.length === 0) e.requiredSkills = "Add at least one required skill";
    if (!form.category) e.category = "Select a category";
    if (!form.deadline) e.deadline = "Set a deadline";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSuccess("Project posted successfully! Redirecting...");
    setTimeout(() => navigate("/projects"), 1500);
  };

  const F = ({ label, name, children, hint }) => (
    <div className="mb-4">
      <label className="cc-label">{label}</label>
      {hint && <div style={{ fontSize: "0.75rem", color: "var(--cc-muted)", marginBottom: 6 }}>{hint}</div>}
      {children}
      {errors[name] && <div style={{ color: "#ff6b6b", fontSize: "0.78rem", marginTop: 4 }}>{errors[name]}</div>}
    </div>
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <button
          style={{ background: "none", border: "none", color: "var(--cc-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, marginBottom: 20, fontSize: "0.88rem" }}
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft size={14} /> Back
        </button>

        <div style={{ maxWidth: 680 }}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.6rem", fontWeight: 800, marginBottom: 4 }}>
            Post a New Project
          </h1>
          <p style={{ color: "var(--cc-muted)", marginBottom: 32, fontSize: "0.9rem" }}>
            Describe your idea and find the right collaborators
          </p>

          {success && <AlertMessage type="success" message={success} />}

          <form onSubmit={handleSubmit}>
            <div className="surface-card mb-4">
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, marginBottom: 20 }}>
                📋 Project Details
              </h3>

              <F label="Project Title" name="title" hint="Give your project a clear, descriptive name">
                <input
                  className={`cc-input form-control ${errors.title ? "is-invalid" : ""}`}
                  placeholder="e.g. EduTrack — AI-powered Attendance System"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </F>

              <F label="Description" name="description" hint="Explain what you're building, its purpose, and what makes it interesting">
                <textarea
                  className={`cc-input form-control ${errors.description ? "is-invalid" : ""}`}
                  rows={5}
                  placeholder="Describe your project in detail. Include the problem you're solving, your approach, and what you've already built..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
                <div style={{ fontSize: "0.73rem", color: "var(--cc-muted)", marginTop: 4, textAlign: "right" }}>
                  {form.description.length} chars
                </div>
              </F>

              <F label="Category" name="category">
                <select
                  className={`cc-select form-control ${errors.category ? "is-invalid" : ""}`}
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="">Select project category</option>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </F>
            </div>

            <div className="surface-card mb-4">
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, marginBottom: 20 }}>
                👥 Team Requirements
              </h3>

              <F label="Required Skills" name="requiredSkills" hint="What skills do you need in your team?">
                <SkillsInput
                  selected={form.requiredSkills}
                  onChange={(s) => setForm({ ...form, requiredSkills: s })}
                  allSkills={allSkills}
                  placeholder="e.g. React, Python, UI/UX..."
                />
              </F>

              <div className="row">
                <div className="col-md-6">
                  <F label="Team Size Needed" name="teamSize" hint="Total members including you">
                    <input
                      type="number"
                      className="cc-input form-control"
                      min={2} max={10}
                      value={form.teamSize}
                      onChange={(e) => setForm({ ...form, teamSize: parseInt(e.target.value) })}
                    />
                  </F>
                </div>
                <div className="col-md-6">
                  <F label="Project Deadline" name="deadline">
                    <input
                      type="date"
                      className={`cc-input form-control ${errors.deadline ? "is-invalid" : ""}`}
                      value={form.deadline}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                    />
                  </F>
                </div>
              </div>
            </div>

            <div className="d-flex gap-3">
              <button type="submit" className="btn-cc-primary" style={{ flex: 2 }} disabled={loading}>
                {loading ? <LoadingSpinner text="Posting project..." /> : "Post Project 🚀"}
              </button>
              <button
                type="button"
                className="btn-ghost-cc"
                style={{ flex: 1 }}
                onClick={() => navigate(-1)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
