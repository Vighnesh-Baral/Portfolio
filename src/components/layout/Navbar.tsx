import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { site } from '../../data/site';

const sections = [
  { label: 'Home', id: 'home' },
  { label: 'Projects', id: 'projects' },
  { label: 'Creative', id: 'creative' },
  { label: 'About', id: 'about' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const sectionHref = (id: string) =>
    pathname === '/' ? `#${id}` : `/#${id}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="glass-nav page-shell" aria-label="Main navigation">
        <a
          className="brand-mark"
          href={sectionHref('home')}
          onClick={closeMenu}
          aria-label={`${site.name}, home`}
        >
          <span>{site.monogram}</span>
          <span className="brand-period">.</span>
        </a>

        <div className="desktop-nav-links">
          {sections.map((section) => (
            <a key={section.id} href={sectionHref(section.id)}>
              {section.label}
            </a>
          ))}
        </div>

        <a className="nav-cta" href={sectionHref('contact')}>
          Let's talk <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-nav-panel glass-surface" id="mobile-navigation">
          {sections.map((section) => (
            <a
              key={section.id}
              href={sectionHref(section.id)}
              onClick={closeMenu}
            >
              {section.label}
            </a>
          ))}
          <a href={sectionHref('contact')} onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </header>
  );
}
