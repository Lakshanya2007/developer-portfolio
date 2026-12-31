import { motion } from 'framer-motion';
import { BookOpen, FolderGit2, Mail, Terminal, User } from 'lucide-react';
import { DOCK_ITEMS } from '../../data/portfolioData';

const ICON_MAP = {
  User,
  FolderGit2,
  Terminal,
  BookOpen,
  Mail,
};

export function Dock({ activeSection, onNavigate }) {
  const handleClick = (event, id) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <div className="dock-wrapper">
      <nav className="dock" aria-label="Section navigation">
        <ul className="dock__list">
          {DOCK_ITEMS.map((item) => {
            const IconComponent = ICON_MAP[item.icon];
            const isActive = activeSection === item.id;

            return (
              <li key={item.id} className="dock__item">
                <motion.a
                  href={item.href}
                  onClick={(e) => handleClick(e, item.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className={`dock__link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  aria-label={item.label}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dock-active-pill"
                      className="dock__active-bg"
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="dock__icon" aria-hidden="true">
                    {IconComponent && <IconComponent size={16} strokeWidth={1.75} />}
                  </span>
                  <span className="dock__label font-mono">{item.label}</span>
                </motion.a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
