import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/profile.js';
import { useActiveSection, useScrollState } from '../hooks/useMotion.js';

// 'home' is observed too, so no nav item stays highlighted once you are back on the hero.
const SECTION_IDS = ['home', ...NAV_LINKS.map((l) => l.id)];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { progress, scrolled } = useScrollState();
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
      <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <a href="#home" className="brand" onClick={closeMenu} aria-label="Khadija Ben Abdelkader, back to top">
        <span className="brand-mark">K.</span><span>Khadija <em>Ben Abdelkader</em></span>
      </a>
      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav id="primary-nav" className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Primary">
        {NAV_LINKS.map(({ label, id }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={closeMenu}
            className={active === id ? 'is-active' : undefined}
            aria-current={active === id ? 'location' : undefined}
          >
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  );
}
