import { useState, useMemo } from "react";
import { Sidebar, ProjectCard, AlertMessage } from "../components";
import { mockProjects, allSkills, categories } from "../data/mockData";
import { FiSearch, FiFilter } from "react-icons/fi";

export default function Projects() {
  const [search, setSearch] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [alert, setAlert] = useState(null);

  const filtered = useMemo(() => {
    return mockProjects.filter((p) => {
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());

      const matchSkills =
        selectedSkills.length === 0 ||
        selectedSkills.every((s) => p.requiredSkills.includes(s));

      const matchCat = !selectedCategory || p.category === selectedCategory;

      return matchSearch && matchSkills && matchCat;
    });
  }, [search, selectedSkills, selectedCategory]);

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleConnect = (p) => {
    setAlert({ msg: `Request sent to ${p.postedBy.name} for "${p.title}" 🚀` });
    setTimeout(() => setAlert(null), 3500);
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedSkills([]);
    setSelectedCategory("");
  };

  const hasFilters = search || selectedSkills.length > 0 || selectedCategory;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-2">
          <div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.6rem", fontWeight: 800, marginBottom: 4 }}>
              Explore Projects
            </h1>
            <p style={{ color: "var(--cc-muted)", margin: 0, fontSize: "0.88rem" }}>
              {filtered.length} projects available for collaboration
            </p>
          </div>
        </div>

        {alert && <AlertMessage type="success" message={alert.msg} onClose={() => setAlert(null)} />}

        {/* Search + Filter bar */}
        <div className="surface-card mb-4">
          <div className="search-input-wrap mb-3">
            <FiSearch className="search-icon" />
            <input
              className="cc-input form-control"
              placeholder="Search projects by title, description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: 42 }}
            />
          </div>

          <div className="mb-3">
            <div style={{ fontSize: "0.78rem", color: "var(--cc-muted)", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>
              Filter by Skill
            </div>
            <div className="d-flex flex-wrap gap-2">
              {allSkills.slice(0, 12).map((s) => (
                <button
                  key={s}
                  className={`filter-chip ${selectedSkills.includes(s) ? "active" : ""}`}
                  onClick={() => toggleSkill(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="d-flex align-items-center gap-3 flex-wrap">
            <div>
              <select
                className="cc-select form-control"
                style={{ width: "auto", padding: "8px 14px", fontSize: "0.85rem" }}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            {hasFilters && (
              <button className="filter-chip active" onClick={clearFilters}>
                Clear All ×
              </button>
            )}
          </div>
        </div>

        {/* Project grid */}
        {filtered.length === 0 ? (
          <div className="text-center" style={{ padding: "60px 0", color: "var(--cc-muted)" }}>
            <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontFamily: "'Syne', sans-serif" }}>No projects found</h3>
            <p>Try adjusting your search or filters</p>
            <button className="btn-sm-cc" onClick={clearFilters}>Clear Filters</button>
          </div>
        ) : (
          <div className="row g-4">
            {filtered.map((p) => (
              <div key={p.id} className="col-md-6 col-lg-4">
                <ProjectCard project={p} onConnect={handleConnect} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
