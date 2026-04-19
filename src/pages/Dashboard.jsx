import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Sidebar, ProjectCard, UserCard, AlertMessage } from "../components";
import { mockProjects, mockUsers } from "../data/mockData";
import { FiPlus, FiTrendingUp, FiUsers, FiFolder, FiStar } from "react-icons/fi";

export default function Dashboard() {
  const { user } = useAuth();
  const [alert, setAlert] = useState(null);

  const handleConnect = (item) => {
    const name = item.postedBy?.name || item.name;
    setAlert({ msg: `Connection request sent to ${name}! 🚀` });
    setTimeout(() => setAlert(null), 3500);
  };

  const stats = [
    { icon: <FiFolder color="#6c63ff" />, label: "Active Projects", val: user?.activeProjects || 2, bg: "rgba(108,99,255,0.1)", border: "rgba(108,99,255,0.2)" },
    { icon: <FiTrendingUp color="#00d4aa" />, label: "Projects Completed", val: user?.projectsCompleted || 6, bg: "rgba(0,212,170,0.08)", border: "rgba(0,212,170,0.2)" },
    { icon: <FiUsers color="#fb923c" />, label: "Connections", val: 14, bg: "rgba(251,146,60,0.08)", border: "rgba(251,146,60,0.2)" },
    { icon: <FiStar color="#fbbf24" />, label: "Avg Rating", val: user?.rating || 4.5, bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.2)" },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        {/* Welcome header */}
        <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3">
          <div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.6rem", fontWeight: 800, marginBottom: 4 }}>
              Hey, {user?.name?.split(" ")[0]} 👋
            </h1>
            <p style={{ color: "var(--cc-muted)", margin: 0, fontSize: "0.9rem" }}>
              Ready to build something amazing today?
            </p>
          </div>
          <Link to="/create-project" className="btn-primary-cc text-decoration-none d-flex align-items-center gap-2"
            style={{ padding: "10px 20px", borderRadius: 10, fontSize: "0.9rem" }}>
            <FiPlus size={16} />
            New Project
          </Link>
        </div>

        {alert && <AlertMessage type="success" message={alert.msg} onClose={() => setAlert(null)} />}

        {/* Stats row */}
        <div className="row g-3 mb-5">
          {stats.map((s) => (
            <div key={s.label} className="col-6 col-lg-3">
              <div style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 12, padding: "20px" }}>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div style={{ fontSize: "1.1rem" }}>{s.icon}</div>
                  <span style={{ fontSize: "0.78rem", color: "var(--cc-muted)", fontWeight: 500 }}>{s.label}</span>
                </div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.7rem", fontWeight: 800 }}>{s.val}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Projects feed */}
        <div className="section-header">
          <h2 className="section-title">Recent Projects</h2>
          <Link to="/projects" className="btn-sm-cc text-decoration-none">See All →</Link>
        </div>

        <div className="row g-4 mb-5">
          {mockProjects.slice(0, 3).map((p) => (
            <div key={p.id} className="col-md-6 col-lg-4">
              <ProjectCard project={p} onConnect={handleConnect} />
            </div>
          ))}
        </div>

        {/* Recommended teammates */}
        <div className="section-header">
          <h2 className="section-title">Recommended Teammates</h2>
          <span style={{ fontSize: "0.8rem", color: "var(--cc-muted)" }}>Based on your skills</span>
        </div>

        <div className="row g-4">
          {mockUsers.map((u) => (
            <div key={u.id} className="col-md-6 col-lg-3">
              <UserCard user={u} onConnect={handleConnect} />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
