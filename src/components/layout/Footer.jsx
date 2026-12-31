import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { DOCK_ITEMS, SITE_META } from '../../data/portfolioData';

export function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  const go = (event, id) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">{SITE_META.brandName}</p>
          <p className="site-footer__role font-mono">{SITE_META.role}</p>
          <p className="site-footer__note text-editorial">Software, built with care.</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          <p className="text-eyebrow">INDEX</p>
          <ul>
            {DOCK_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={item.href} onClick={(e) => go(e, item.id)} className="font-mono">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__links">
          <p className="text-eyebrow">ELSEWHERE</p>
          <ul>
            <li>
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono"
              >
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bar">
        <p className="font-mono site-footer__text">
          © {year} {SITE_META.brandName}
        </p>
        <button
          type="button"
          className="site-footer__top font-mono"
          onClick={() => onNavigate('workspace')}
        >
          <ArrowUp size={13} aria-hidden="true" />
          Back to top
        </button>
      </div>
    </footer>
  );
}
