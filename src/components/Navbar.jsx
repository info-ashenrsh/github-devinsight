
export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <div className="brand-icon">
          <span>⌘</span>
        </div>

        <span>
          Dev<span className="accent">Insight</span>
        </span>
      </div>

      <div className="nav-center">
        <span>▦</span>
        <span>Developer Dashboard</span>
      </div>

      <div className="nav-actions">
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="github-link"
        >
          GitHub ↗
        </a>
      </div>
    </header>
  );
}
