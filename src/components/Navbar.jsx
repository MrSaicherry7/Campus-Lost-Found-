import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          Campus Lost &amp; Found
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Dashboard
          </NavLink>
          <NavLink to="/browse" onClick={closeMenu}>
            Browse Items
          </NavLink>
          <NavLink to="/report-lost" onClick={closeMenu}>
            Report Lost
          </NavLink>
          <NavLink to="/report-found" onClick={closeMenu}>
            Report Found
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}