import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Printer, X } from 'lucide-react';
import { PROFILE_DATA, PROJECTS_DATA, SITE_META } from '../../data/portfolioData';
import { Badge } from './Badge';

export function ResumeModal({ isOpen, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="resume-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          role="presentation"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="resume-sheet"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="resume-sheet__header">
              <div>
                <p className="text-eyebrow">RESUME // SUMMARY SHEET</p>
                <h2 id="resume-modal-title" className="resume-sheet__name">
                  {PROFILE_DATA.name}
                </h2>
                <p className="resume-sheet__subtitle">{PROFILE_DATA.subtitle}</p>
              </div>

              <div className="resume-sheet__actions no-print">
                <button
                  type="button"
                  className="ui-btn ui-btn--secondary"
                  onClick={handlePrint}
                >
                  <Printer size={15} aria-hidden="true" />
                  <span>Print</span>
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="ui-btn ui-btn--icon"
                  onClick={onClose}
                  aria-label="Close resume preview"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div className="resume-sheet__content">
              <div className="resume-sheet__block">
                <h3 className="resume-sheet__heading font-mono">01 // OVERVIEW</h3>
                <p className="resume-sheet__text">{PROFILE_DATA.tagline}</p>
                <p className="resume-sheet__text resume-sheet__text--muted">
                  {PROFILE_DATA.bio}
                </p>
                <div className="cluster">
                  {PROFILE_DATA.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </div>

              <div className="resume-sheet__block">
                <h3 className="resume-sheet__heading font-mono">02 // SELECTED PROJECTS</h3>
                <ul className="resume-sheet__projects">
                  {PROJECTS_DATA.map((project) => (
                    <li key={project.id} className="resume-sheet__project">
                      <div className="resume-sheet__project-top">
                        <strong>{project.title}</strong>
                        <span className="font-mono resume-sheet__scope">
                          {project.scopeBadge}
                        </span>
                      </div>
                      <p className="resume-sheet__text resume-sheet__text--muted">
                        {project.details}
                      </p>
                      <p className="font-mono resume-sheet__stack">
                        {project.stack.join(' · ')}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="resume-sheet__footer">
                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-link font-mono"
                >
                  <span>{PROFILE_DATA.githubLabel}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                {SITE_META.resumeUrl ? (
                  <a href={SITE_META.resumeUrl} download className="ui-btn ui-btn--primary">
                    Download PDF
                  </a>
                ) : (
                  <span className="font-mono resume-sheet__stage-note">
                    PDF resume not added yet. Use Print to save this summary as a PDF.
                  </span>
                )}
              </footer>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
