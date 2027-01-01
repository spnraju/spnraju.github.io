// src/components/Navbar.jsx
import { Link, useLocation } from 'react-router';
import { FaSun, FaMoon, FaPlay, FaPause } from 'react-icons/fa';
import { toggleMotion } from '../motion.js';

// The theme lives on <html> rather than in React state, so prerendered markup hydrates the same in both themes.
function toggleTheme() {
  const root = document.documentElement;
  const theme = root.classList.contains('theme-light') ? 'dark' : 'light';
  root.className = `theme-${theme}`;
  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch (e) {
    console.warn('Storage access restricted:', e);
  }
}

export default function Navbar() {
  const location = useLocation();

  const getLinkStyle = (path) => ({
    color: location.pathname === path ? 'var(--accent-blue)' : 'var(--text-muted)',
    textDecoration: 'none',
    fontWeight: location.pathname === path ? '600' : '400',
    fontSize: '0.95rem',
    transition: 'color 0.2s ease',
  });

  return (
    <nav style={{
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '1.25rem 0', 
      borderBottom: '1px solid var(--border-color)', 
      marginBottom: '2.5rem'
    }} className="nav-links">
      
      <Link to="/" style={{ 
        color: 'var(--text-main)', 
        textDecoration: 'none', 
        fontWeight: '700', 
        fontSize: '1.25rem',
        letterSpacing: '-0.5px'
      }}>
        spnraju<span style={{ color: 'var(--accent-blue)' }}>.dev</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <Link to="/" style={getLinkStyle('/')}>Home</Link>
        <Link to="/timeline" style={getLinkStyle('/timeline')}>Timeline</Link>
        <Link to="/projects" style={getLinkStyle('/projects')}>Projects</Link>
        <Link to="/contact" style={getLinkStyle('/contact')}>Contact</Link>
        
        <div className="nav-controls">
          <button type="button" className="icon-button" onClick={toggleMotion} aria-label="Toggle animations" title="Toggle animations">
            <FaPause className="icon-pause" size={16} aria-hidden="true" />
            <FaPlay className="icon-play" size={16} aria-hidden="true" />
          </button>
          <button type="button" className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle dark mode">
            <FaSun className="icon-sun" size={20} aria-hidden="true" />
            <FaMoon className="icon-moon" size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </nav>
  );
}
