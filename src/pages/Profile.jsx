import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Sidebar, SkillBadge, StarRating, AlertMessage, SkillsInput } from "../components";
import { mockProjects, allSkills } from "../data/mockData";
import { FiEdit2, FiCheck, FiFolder, FiAward, FiUsers } from "react-icons/fi";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...user });
  const [alert, setAlert] = useState(null);

  const userProjects = mockProjects.slice(0, 2); // Mock projects for this user

  const handleSave = async () => {
    updateUser(form);
    setEditing(false);
    setAlert({ msg: "Profile updated successfully!" });
    setTimeout(() => setAlert(null), 2500);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div style={{ maxWidth: 760 }}>
          {alert && <AlertMessage type="success" message={alert.msg} onClose={() => setAlert(null)} />}

          {/* Profile header card */}
          <div className="profile-header mb-4">
            <div className="d-flex align-items-start justify-content-between flex-wrap gap-3">
              <div className="d-flex align-items-center gap-4">
                <div
                  className="avatar-circle xl"
                  style={{ background: "linear-gradient(135deg, #6c63ff, #00d4aa)" }}
                >
                  {user?.avatar}
                </div>
                <div>
                  {editing ? (
                    <input
                      className="cc-input form-control mb-2"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.3rem", maxWidth: 260 }}
                    />
                  ) : (
                    <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.5rem", fontWeight: 800, marginBottom: 4 }}>
                      {user?.name}
                    </h1>
                  )}
                  <div style={{ color: "var(--cc-muted)", fontSize: "0.9rem", marginBottom: 8 }}>
                    {user?.branch} · Semester {user?.semester}
                  </div>
                  <StarRating rating={user?.rating || 4.5} />
                </div>
              </div>

              <button
                className={editing ? "btn-cc-primary" : "btn-sm-cc"}
                style={{ width: "auto", padding: "9px 18px", display: "flex", alignItems: "center", gap: 7 }}
                onClick={editing ? handleSave : () => setEditing(true)}
              >
                {editing ? <><FiCheck size={14} /> Save Changes</> : <><FiEdit2 size={14} /> Edit Profile</>}
              </button>
            </div>

            {/* Stats row */}
            <div className="d-flex gap-4 mt-4" style={{ paddingTop: 20, borderTop: "1px solid var(--cc-border)" }}>
              {[
                { icon: <FiFolder size={14} />, label: "Projects", val: user?.projectsCompleted || 6 },
                { icon: <FiUsers size={14} />, label: "Collaborations", val: 14 },
                { icon: <FiAward size={14} />, label: "Avg Rating", val: (user?.rating || 4.5) + "/5" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.4rem", fontWeight: 800 }}>{s.val}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.78rem", color: "var(--cc-muted)" }}>
                    {s.icon}{s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div className="surface-card mb-4">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, marginBottom: 14 }}>About</h3>
            {editing ? (
              <textarea
                className="cc-input form-control"
                rows={4}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
              />
            ) : (
              <p style={{ color: user?.bio ? "var(--cc-text)" : "var(--cc-muted)", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>
                {user?.bio || "No bio yet. Click Edit Profile to add one!"}
              </p>
            )}
          </div>

          {/* Skills */}
          <div className="surface-card mb-4">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, marginBottom: 14 }}>Skills</h3>
            {editing ? (
              <SkillsInput
                selected={form.skills || []}
                onChange={(s) => setForm({ ...form, skills: s })}
                allSkills={allSkills}
              />
            ) : (
              <div className="d-flex flex-wrap gap-2">
                {(user?.skills || []).map((s) => (
                  <SkillBadge key={s} skill={s} variant="teal" />
                ))}
                {(!user?.skills || user.skills.length === 0) && (
                  <span style={{ color: "var(--cc-muted)", fontSize: "0.85rem" }}>No skills added yet</span>
                )}
              </div>
            )}
          </div>

          {/* Active projects */}
          <div className="surface-card">
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, marginBottom: 14 }}>Active Projects</h3>
            <div className="d-flex flex-column gap-3">
              {userProjects.map((p) => (
                <div key={p.id} style={{
                  display: "flex", alignItems: "center", gap: 16,
                  padding: "14px 16px", background: "var(--cc-bg)",
                  border: "1px solid var(--cc-border)", borderRadius: 10,
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: "rgba(108,99,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <FiFolder color="#6c63ff" size={18} />
                  </div>
                  <div className="flex-grow-1">
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: "0.9rem", marginBottom: 2 }}>{p.title}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--cc-muted)" }}>{p.category} · Deadline {p.deadline}</div>
                  </div>
                  <span className="project-category-badge" style={{ margin: 0 }}>{p.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
