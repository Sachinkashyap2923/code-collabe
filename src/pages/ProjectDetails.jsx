import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Sidebar, SkillBadge, Avatar, StarRating, AlertMessage } from "../components";
import { mockProjects, mockUsers } from "../data/mockData";
import { FiArrowLeft, FiCalendar, FiUsers, FiClock, FiHeart, FiShare2 } from "react-icons/fi";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = mockProjects.find((p) => p.id === parseInt(id));
  const [joined, setJoined] = useState(false);
  const [alert, setAlert] = useState(null);

  if (!project) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-main d-flex align-items-center justify-content-center">
          <div className="text-center">
            <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔍</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif" }}>Project not found</h2>
            <Link to="/projects" className="btn-sm-cc text-decoration-none mt-3 d-inline-block">Browse Projects</Link>
          </div>
        </main>
      </div>
    );
  }

  const handleJoin = () => {
    setJoined(true);
    setAlert({ msg: `Request sent to ${project.postedBy.name}! They'll review and get back to you. 🚀` });
    setTimeout(() => setAlert(null), 4000);
  };

  const daysLeft = Math.max(0, Math.ceil((new Date(project.deadline) - new Date()) / (1000 * 60 * 60 * 24)));
  const teamMembers = mockUsers.slice(0, project.currentTeam);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <button
          style={{ background: "none", border: "none", color: "var(--cc-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, marginBottom: 20, fontSize: "0.88rem" }}
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft size={14} /> Back to Projects
        </button>

        {alert && <AlertMessage type="success" message={alert.msg} onClose={() => setAlert(null)} />}

        <div className="row g-4">
          {/* Main content */}
          <div className="col-lg-8">
            <div className="surface-card mb-4">
              <span className="project-category-badge">{project.category}</span>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.6rem", fontWeight: 800, marginBottom: 16, lineHeight: 1.2 }}>
                {project.title}
              </h1>

              <div className="d-flex flex-wrap gap-3 mb-4" style={{ fontSize: "0.82rem", color: "var(--cc-muted)" }}>
                <span className="d-flex align-items-center gap-1">
                  <FiCalendar size={13} /> Posted {project.postedDate}
                </span>
                <span className="d-flex align-items-center gap-1">
                  <FiClock size={13} /> Deadline {project.deadline}
                </span>
                <span className="d-flex align-items-center gap-1" style={{ color: daysLeft < 30 ? "#ff6b6b" : "var(--cc-muted)" }}>
                  ⏱ {daysLeft} days left
                </span>
                <span className="d-flex align-items-center gap-1">
                  <FiHeart size={13} /> {project.likes} likes
                </span>
              </div>

              <div style={{ borderTop: "1px solid var(--cc-border)", paddingTop: 20, marginBottom: 20 }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, marginBottom: 12 }}>About this Project</h3>
                <p style={{ color: "var(--cc-muted)", lineHeight: 1.8, fontSize: "0.9rem" }}>{project.description}</p>
              </div>

              <div style={{ borderTop: "1px solid var(--cc-border)", paddingTop: 20 }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, marginBottom: 14 }}>Required Skills</h3>
                <div className="d-flex flex-wrap gap-2">
                  {project.requiredSkills.map((s) => (
                    <SkillBadge key={s} skill={s} variant="teal" />
                  ))}
                </div>
              </div>
            </div>

            {/* Team section */}
            <div className="surface-card">
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, marginBottom: 16 }}>
                Current Team ({project.currentTeam}/{project.teamSize})
              </h3>

              <div className="d-flex gap-3 mb-4">
                {/* Project owner */}
                <div style={{ textAlign: "center" }}>
                  <Avatar initials={project.postedBy.avatar} />
                  <div style={{ fontSize: "0.72rem", color: "var(--cc-muted)", marginTop: 6 }}>{project.postedBy.name}</div>
                  <div style={{ fontSize: "0.65rem", color: "#6c63ff" }}>Owner</div>
                </div>
                {teamMembers.map((m) => (
                  <div key={m.id} style={{ textAlign: "center" }}>
                    <Avatar initials={m.avatar} />
                    <div style={{ fontSize: "0.72rem", color: "var(--cc-muted)", marginTop: 6 }}>{m.name.split(" ")[0]}</div>
                    <div style={{ fontSize: "0.65rem", color: "var(--cc-muted)" }}>Member</div>
                  </div>
                ))}
                {/* Empty slots */}
                {Array.from({ length: project.teamSize - project.currentTeam - 1 }).map((_, i) => (
                  <div key={i} style={{ textAlign: "center" }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%",
                      border: "2px dashed rgba(108,99,255,0.4)", display: "flex",
                      alignItems: "center", justifyContent: "center", color: "#6c63ff", fontSize: "1rem",
                    }}>+</div>
                    <div style={{ fontSize: "0.72rem", color: "rgba(108,99,255,0.5)", marginTop: 6 }}>Open</div>
                  </div>
                ))}
              </div>

              <div style={{
                background: "rgba(108,99,255,0.06)", border: "1px solid rgba(108,99,255,0.15)",
                borderRadius: 10, padding: "12px 16px", fontSize: "0.85rem", color: "var(--cc-muted)",
              }}>
                🎯 <strong style={{ color: "var(--cc-text)" }}>{project.teamSize - project.currentTeam} spots remaining.</strong>{" "}
                The team is actively looking for collaborators with the skills listed above.
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            {/* Posted by card */}
            <div className="surface-card mb-4">
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.9rem", fontWeight: 700, marginBottom: 14, color: "var(--cc-muted)", textTransform: "uppercase", letterSpacing: 1, fontSize: "0.72rem" }}>
                Posted By
              </h3>
              <div className="d-flex align-items-center gap-3">
                <Avatar initials={project.postedBy.avatar} />
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{project.postedBy.name}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--cc-muted)" }}>{project.postedBy.branch}</div>
                  <StarRating rating={4.7} />
                </div>
              </div>
              <button
                className="btn-connect w-100 mt-3"
                onClick={() => alert("Message sent!")}
              >
                💬 Send Message
              </button>
            </div>

            {/* Apply card */}
            <div style={{
              background: "linear-gradient(135deg, rgba(108,99,255,0.15), rgba(0,212,170,0.08))",
              border: "1px solid rgba(108,99,255,0.25)",
              borderRadius: "var(--radius)", padding: 24,
            }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: 8, fontSize: "1.05rem" }}>
                Want to join this project?
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--cc-muted)", marginBottom: 16, lineHeight: 1.6 }}>
                Send a request to the project owner. They'll review your profile and get back to you.
              </p>

              <div className="d-flex flex-column gap-2 mb-4" style={{ fontSize: "0.8rem" }}>
                <div className="d-flex align-items-center gap-2">
                  <FiUsers size={13} color="#6c63ff" />
                  <span style={{ color: "var(--cc-muted)" }}>{project.teamSize - project.currentTeam} spots available</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FiCalendar size={13} color="#6c63ff" />
                  <span style={{ color: "var(--cc-muted)" }}>Deadline: {project.deadline}</span>
                </div>
              </div>

              <button
                className="btn-cc-primary"
                onClick={handleJoin}
                disabled={joined}
                style={{ padding: "12px" }}
              >
                {joined ? "✓ Request Sent!" : "Request to Join"}
              </button>

              <button
                style={{ background: "none", border: "none", color: "var(--cc-muted)", cursor: "pointer", width: "100%", marginTop: 10, fontSize: "0.82rem", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
              >
                <FiShare2 size={13} /> Share Project
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
