function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">
        <span className="brand-icon">M</span>
        <span>MeterLine</span>
      </div>

      <div className="nav-links">
        <a href="#how-it-works">How it works</a>
        <a href="#analyzer">Cost Analyzer</a>
      </div>

      <span className="nav-badge">LLM Cost Optimizer</span>
    </nav>
  );
}

export default Navbar;
