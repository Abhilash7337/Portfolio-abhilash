import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/about',    label: 'About'    },
  { to: '/resume',   label: 'Resume'   },
  { to: '/projects', label: 'Projects' },
  { to: '/contact',  label: 'Contact'  },
];

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

export default function Header({ theme, toggleTheme, menuOpen, setMenuOpen }) {
  return (
    <>
      <a href="#main-content" className="sr-only" style={{ position: 'fixed', top: '0.5rem', left: '0.5rem', zIndex: 999, padding: '0.75rem 1.25rem', background: 'var(--color-accent-fill)', color: 'var(--color-on-accent)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-ui)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', borderRadius: 'var(--radius-sm)' }}>
        Skip to content
      </a>

      <header className="site-header" role="banner">
        {/* Logo */}
        <Link to="/" className="site-logo" aria-label="Abhilash Podisetty — home">
          <span className="logo-text">AP</span>
        </Link>

        {/* Desktop nav */}
        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Hamburger (mobile) */}
          <button
            className="hamburger-button"
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className={`hamburger-icon${menuOpen ? ' hamburger-icon--open' : ''}`} aria-hidden="true">
              <span /><span /><span />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile slide menu */}
      <div
        className={`slide-menu-overlay${menuOpen ? ' slide-menu-overlay--open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <nav
        className={`slide-menu${menuOpen ? ' slide-menu--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <button
          className="slide-menu-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>
        <ul className="mobile-nav-list">
          <li>
            <Link to="/" className="mobile-nav-home">
              <span className="mobile-nav-name">Abhilash Podisetty</span>
            </Link>
          </li>
          {NAV_ITEMS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
