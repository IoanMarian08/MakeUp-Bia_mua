import { Menu, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const links = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Services', path: '/services' },
  { label: 'Booking', path: '/booking' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <Sparkles size={18} />
          </span>
          <span>
            Bia <strong>MUA</strong>
          </span>
        </Link>

        <button
          className="icon-button mobile-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-links ${open ? 'is-open' : ''}`} id="primary-navigation">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <NavLink className="admin-link" to="/admin" onClick={() => setOpen(false)}>
            Admin
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
