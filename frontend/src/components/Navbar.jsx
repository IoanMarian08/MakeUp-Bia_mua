import { Menu, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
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

        <button className="icon-button mobile-toggle" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-links ${open ? 'is-open' : ''}`}>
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
