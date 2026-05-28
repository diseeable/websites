const projects = [
  {
    id: "01",
    title: "Project Title",
    year: "2024",
    category: "Brand Identity",
    description:
      "A short, clear description of this project — the client, the brief, what you made, and what made it work.",
    tags: ["Identity", "Visual Design", "Typography"],
    link: "#",
  },
  {
    id: "02",
    title: "Project Title",
    year: "2024",
    category: "Art Direction",
    description:
      "Replace this with the real story. Keep it concise — one or two sentences that capture what this project is and why it matters.",
    tags: ["Art Direction", "Photography", "Editorial"],
    link: "#",
  },
  {
    id: "03",
    title: "Project Title",
    year: "2023",
    category: "Digital Experience",
    description:
      "A digital project. Describe the context, the problem you solved, and the result.",
    tags: ["UI Design", "Motion", "Web"],
    link: "#",
  },
  {
    id: "04",
    title: "Project Title",
    year: "2023",
    category: "Campaign",
    description:
      "A campaign. Describe what it was for, what you directed, and what the outcome was.",
    tags: ["Campaign", "Creative Direction", "Copy"],
    link: "#",
  },
  {
    id: "05",
    title: "Project Title",
    year: "2022",
    category: "Brand Identity",
    description:
      "Another identity project. Give it a voice — describe what was distinctive about this one.",
    tags: ["Identity", "Strategy", "Packaging"],
    link: "#",
  },
  {
    id: "06",
    title: "Project Title",
    year: "2022",
    category: "Editorial",
    description:
      "An editorial piece. Describe the publication, the brief, and what you brought to it.",
    tags: ["Editorial", "Typography", "Print"],
    link: "#",
  },
];

export default function PortfolioPage() {
  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div
          className="section-header fade-up-1"
          style={{ marginTop: "48px" }}
        >
          <span className="section-title">Portfolio</span>
          <span className="section-count">{projects.length} Projects</span>
        </div>

        {/* Grid */}
        <div className="portfolio-grid fade-up-2">
          {projects.map((project) => (
            <a key={project.id} href={project.link} className="project-item">
              {/* Image */}
              <div className="project-image">
                <span className="project-image-placeholder">Image</span>
              </div>

              {/* Info */}
              <div className="project-body">
                <span className="project-index">
                  {project.id} — {project.year} — {project.category}
                </span>
                <h2 className="project-title">{project.title}</h2>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Note */}
        <p
          className="fade-up-3"
          style={{
            textAlign: "center",
            padding: "64px 0",
            fontSize: "13px",
            color: "#bbbbbb",
            letterSpacing: "0.04em",
          }}
        >
          More work available upon request.
        </p>
      </div>

      <footer className="footer">
        <span className="footer-copy">© {new Date().getFullYear()} Tati</span>
        <ul className="footer-links">
          <li><a href="mailto:your@email.com">Email</a></li>
          <li><a href="#">Instagram</a></li>
          <li><a href="#">LinkedIn</a></li>
        </ul>
      </footer>
    </div>
  );
}
