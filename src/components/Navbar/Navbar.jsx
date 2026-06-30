import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#" className="navbar-brand">
        <span>✦</span>
        <strong>danielle.dev</strong>
      </a>

      <nav className="navbar-links">
        <a href="#about">about</a>
        <a href="#blog">blog</a>
        <a href="#projects">projects</a>
        <a href="#terminal">terminal</a>
        <a className="navbar-cta" href="mailto:hello@example.com">contact</a>
      </nav>
    </header>
  );
}
