import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { SITE_META, TOP_NAV_LINKS } from '../../data/portfolioData';

export function Navbar({ activeSection, onNavigate, onOpenResume }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (event, item) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(item.id);
  };

  return (
    <header className="top-nav">
      <div className="container top-nav__inner">
        <a
          href="#workspace"
          className="top-nav__brand"
          onClick={(e) => handleLinkClick(e, { id: 'workspace' })}
        >
          <span className="top-nav__brand-mark" aria-hidden="true" />
          <span className="top-nav__brand-name">{SITE_META.brandName}</span>
        </a>

        <nav className="top-nav__links" aria-label="Primary navigation">
          {TOP_NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item)}
                className={`top-nav__link font-mono ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="top-nav-indicator"
                    className="top-nav__indicator"
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                  />
                )}
                <span className="top-nav__link-label">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="top-nav__actions">
          <button
            type="button"
            className="ui-btn ui-btn--secondary top-nav__resume"
            onClick={onOpenResume}
          >
            <FileText size={14} aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="ui-btn ui-btn--icon top-nav__menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <Menu size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          className="top-nav__mobile-drawer"
          aria-label="Mobile navigation"
        >
          <div className="container top-nav__mobile-list">
            {TOP_NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  className={`top-nav__mobile-link font-mono ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
