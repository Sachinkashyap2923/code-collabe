// src/components/index.jsx — All reusable components

import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FiCode, FiGrid, FiFolder, FiMessageSquare, FiUser,
  FiLogOut, FiStar, FiUsers, FiCalendar, FiCheck, FiX,
  FiAlertCircle, FiCheckCircle, FiZap
} from "react-icons/fi";

// ============================================
// SKILL BADGE
// ============================================
export function SkillBadge({ skill, variant = "teal" }) {
  const classes = {
    teal: "skill-badge",
    purple: "skill-badge purple",
    orange: "skill-badge orange",
  };
  return <span className={classes[variant] || "skill-badge"}>{skill}</span>;
}

// ============================================
// SKILLS MULTI-SELECT INPUT
// ============================================
export function SkillsInput({ selected, onChange, allSkills, placeholder = "Add skills..." }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = allSkills.filter(
    (s) => s.toLowerCase().includes(query.toLowerCase()) && !selected.includes(s)
  );

  const add = (skill) => {
    onChange([...selected, skill]);
    setQuery("");
  };

  const remove = (skill) => onChange(selected.filter((s) => s !== skill));

  return (
    <div className="position-relative">
      <div className="skills-container" onClick={() => setOpen(true)}>
        {selected.map((s) => (
          <span className="skill-tag" key={s}>
            {s}
            <button type="button" onClick={(e) => { e.stopPropagation(); remove(s); }}>×</button>
          </span>
        ))}
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          placeholder={selected.length === 0 ? placeholder : ""}
          style={{ border: "none", background: "transparent", outline: "none", color: "var(--cc-text)", fontSize: "0.88rem", minWidth: 120 }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
        />
      </div>
      {open && filtered.length > 0 && (
        <div className="skill-dropdown">
          {filtered.slice(0, 10).map((s) => (
            <div key={s} className="skill-option" onMouseDown={() => add(s)}>{s}</div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================
// LOADING SPINNER
// ============================================
export function LoadingSpinner({ size = "sm", text }) {
  return (
    <div className="d-flex align-items-center gap-2">
      <div className="cc-spinner" style={size === "lg" ? { width: 32, height: 32, borderWidth: 3 } : {}} />
      {text && <span className="text-muted-cc" style={{ fontSize: "0.88rem" }}>{text}</span>}
    </div>
  );
}

// ============================================
// ALERT MESSAGE
// ============================================
export function AlertMessage({ type = "success", message, onClose }) {
  if (!message) return null;
  return (
    <div className={`alert-cc ${type} mb-3`}>
      {type === "success" ? <FiCheckCircle /> : <FiAlertCircle />}
      <span className="flex-grow-1">{message}</span>
      {onClose && (
        <button style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", padding: 0 }} onClick={onClose}>
          <FiX />
        </button>
      )}
    </div>
  );
}

// ============================================
// AVATAR CIRCLE
// ============================================
export function Avatar({ initials, size = "md" }) {
  return <div className={`avatar-circle ${size === "lg" ? "lg" : size === "xl" ? "xl" : ""}`}>{initials}</div>;
}

// ============================================
// STARS RATING
// ============================================
export function StarRating({ rating, max = 5 }) {
  return (
    <div className="stars">
      {Array.from({ length: max }).map((_, i) => (
        <FiStar key={i} fill={i < Math.floor(rating) ? "#fbbf24" : "none"} size={14} />
      ))}
      <span style={{ fontSize: "0.8rem", color: "var(--cc-muted)", marginLeft: 4 }}>{rating}</span>
    </div>
  );
}

// ============================================
// PROJECT CARD
// ============================================
export function ProjectCard({ project, onConnect, compact }) {
  const [sent, setSent] = useState(false);

  const handleConnect = () => {
    setSent(true);
    if (onConnect) onConnect(project);
  };

  const filled = project.currentTeam || 1;
  const total = project.teamSize;

  return (
    <div className="project-card">
      <span className="project-category-badge">{project.category}</span>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>

      <div className="d-flex flex-wrap gap-1 mt-3 mb-3">
        {project.requiredSkills.slice(0, 4).map((s) => (
          <SkillBadge key={s} skill={s} />
        ))}
        {project.requiredSkills.length > 4 && (
          <span className="skill-badge" style={{ background: "rgba(255,255,255,0.05)", color: "var(--cc-muted)", borderColor: "var(--cc-border)" }}>
            +{project.requiredSkills.length - 4}
          </span>
        )}
      </div>

      <div className="d-flex align-items-center gap-2 mb-3">
        <Avatar initials={project.postedBy.avatar} />
        <div>
          <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--cc-text)" }}>{project.postedBy.name}</div>
          <div style={{ fontSize: "0.75rem", color: "var(--cc-muted)" }}>{project.postedBy.branch}</div>
        </div>
      </div>

      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <FiUsers size={13} color="var(--cc-muted)" />
          <span style={{ fontSize: "0.78rem", color: "var(--cc-muted)" }}>
            {filled}/{total} members
          </span>
          <div className="team-progress">
            {Array.from({ length: total }).map((_, i) => (
              <div key={i} className={`team-dot ${i < filled ? "filled" : ""}`} />
            ))}
          </div>
        </div>
        <div className="d-flex align-items-center gap-1" style={{ fontSize: "0.75rem", color: "var(--cc-muted)" }}>
          <FiCalendar size={12} />
          {project.deadline}
        </div>
      </div>

      <div className="d-flex gap-2 mt-auto">
        <Link to={`/project/${project.id}`} className="btn-sm-cc flex-grow-1 text-center text-decoration-none">
          View Details
        </Link>
        <button className="btn-connect" onClick={handleConnect} disabled={sent}>
          {sent ? <><FiCheck size={12} /> Sent</> : "Connect"}
        </button>
      </div>
    </div>
  );
}

// ============================================
// USER CARD (teammate recommendation)
// ============================================
export function UserCard({ user, onConnect }) {
  const [sent, setSent] = useState(false);

  return (
    <div className="user-card">
      <div className="d-flex align-items-start gap-3 mb-3">
        <Avatar initials={user.avatar} />
        <div className="flex-grow-1 min-width-0">
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.95rem" }}>{user.name}</div>
          <div style={{ fontSize: "0.78rem", color: "var(--cc-muted)" }}>{user.branch} · Sem {user.semester}</div>
          <StarRating rating={user.rating} />
        </div>
        <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#00d4aa", textAlign: "center" }}>
          <div style={{ fontSize: "1rem" }}>{user.matchScore}%</div>
          <div style={{ color: "var(--cc-muted)", fontWeight: 500 }}>match</div>
        </div>
      </div>

      <div className="match-bar mb-3">
        <div className="match-bar-fill" style={{ width: `${user.matchScore}%` }} />
      </div>

      <p style={{ fontSize: "0.8rem", color: "var(--cc-muted)", lineHeight: 1.5, marginBottom: 12 }}>
        {user.bio}
      </p>

      <div className="d-flex flex-wrap gap-1 mb-3">
        {user.skills.slice(0, 3).map((s) => (
          <SkillBadge key={s} skill={s} variant="purple" />
        ))}
      </div>

      <button
        className="btn-connect w-100"
        onClick={() => { setSent(true); if (onConnect) onConnect(user); }}
        disabled={sent}
      >
        {sent ? <><FiCheck size={12} /> Request Sent</> : "Connect"}
      </button>
    </div>
  );
}

// ============================================
// SIDEBAR NAV
// ============================================
export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = [
    { path: "/dashboard", icon: <FiGrid />, label: "Dashboard" },
    { path: "/projects", icon: <FiFolder />, label: "Projects" },
    { path: "/messages", icon: <FiMessageSquare />, label: "Messages" },
    { path: "/profile", icon: <FiUser />, label: "Profile" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="cc-brand">
          Code<span>Collab</span>
        </div>
        <div style={{ fontSize: "0.75rem", color: "var(--cc-muted)", marginTop: 4 }}>
          Student Collaboration
        </div>
      </div>

      <nav className="flex-grow-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-nav-item ${location.pathname === item.path ? "active" : ""}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div style={{ padding: "0 10px", marginTop: "auto" }}>
        <div style={{ borderTop: "1px solid var(--cc-border)", paddingTop: 16, marginTop: 16 }}>
          <div className="d-flex align-items-center gap-2 px-2 mb-3">
            <Avatar initials={user?.avatar || "U"} />
            <div>
              <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--cc-text)" }}>{user?.name}</div>
              <div style={{ fontSize: "0.72rem", color: "var(--cc-muted)" }}>{user?.branch}</div>
            </div>
          </div>
          <button className="sidebar-nav-item" onClick={handleLogout} style={{ color: "#ff6b6b" }}>
            <FiLogOut />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================
// TOP NAVBAR (for landing/auth pages)
// ============================================
export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="cc-navbar">
      <div className="container d-flex align-items-center justify-content-between">
        <Link to="/" className="cc-brand">Code<span>Collab</span></Link>

        <div className="d-none d-md-flex align-items-center gap-3">
          {user ? (
            <>
              <Link to="/dashboard" className="nav-link-cc">Dashboard</Link>
              <Link to="/projects" className="nav-link-cc">Projects</Link>
              <button
                className="btn-sm-cc"
                onClick={() => { logout(); navigate("/"); }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link-cc">Login</Link>
              <Link to="/signup" className="btn-primary-cc" style={{ textDecoration: "none", padding: "8px 20px", borderRadius: 8, fontSize: "0.88rem" }}>
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          className="d-md-none"
          style={{ background: "none", border: "1px solid var(--cc-border)", color: "white", padding: "6px 10px", borderRadius: 6 }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="container mt-2 d-md-none" style={{ borderTop: "1px solid var(--cc-border)", paddingTop: 12 }}>
          <Link to="/login" className="d-block nav-link-cc py-2" onClick={() => setMenuOpen(false)}>Login</Link>
          <Link to="/signup" className="d-block nav-link-cc py-2" onClick={() => setMenuOpen(false)}>Sign Up</Link>
        </div>
      )}
    </nav>
  );
}

// ============================================
// PROTECTED ROUTE WRAPPER
// ============================================
export function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "100vh", gap: 20 }}>
        <FiZap size={40} color="#6c63ff" />
        <h3 style={{ fontFamily: "'Syne', sans-serif" }}>Access Restricted</h3>
        <p style={{ color: "var(--cc-muted)" }}>Please log in to continue.</p>
        <button className="btn-cc-primary" style={{ width: "auto", padding: "10px 24px" }} onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  return children;
}
