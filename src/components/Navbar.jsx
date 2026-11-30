import './Navbar.css';

function Navbar({ activePage, onNavigate }) {
  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'browse', label: 'Browse Items' },
    { id: 'report-lost', label: 'Report Lost' },
    { id: 'report-found', label: 'Report Found' },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <button
          type="button"
          className="navbar-brand"
          onClick={() => onNavigate('home')}
        >
          <span className="brand-badge">CF</span>
          <span className="brand-text">
            <strong>CampusFind</strong>
            <small>College Lost &amp; Found</small>
          </span>
        </button>

        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-btn ${activePage === link.id ? 'active' : ''}`}
              onClick={() => onNavigate(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
