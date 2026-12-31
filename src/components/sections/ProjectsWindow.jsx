import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Folder } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { Badge } from '../ui/Badge';
import { Window } from '../ui/Window';

export function ProjectsWindow({
  isFocused,
  isCollapsed,
  onToggleFocus,
  onToggleCollapse,
  onNavigateToProjects,
}) {
  const [selectedId, setSelectedId] = useState(PROJECTS_DATA[0].id);

  const selectedProject =
    PROJECTS_DATA.find((item) => item.id === selectedId) ?? PROJECTS_DATA[0];

  return (
    <Window
      id="window-projects"
      title="Selected projects"
      indexLabel="03 · Index"
      statusLabel={`${PROJECTS_DATA.length} ITEMS`}
      accent="violet"
      isFocused={isFocused}
      isCollapsed={isCollapsed}
      onToggleFocus={onToggleFocus}
      onToggleCollapse={onToggleCollapse}
      className="workspace-window--projects"
    >
      <div className="projects-folder">
        <div
          className="projects-folder__list"
          role="listbox"
          aria-label="Featured project previews"
        >
          {PROJECTS_DATA.map((project) => {
            const isSelected = project.id === selectedProject.id;

            return (
              <button
                key={project.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedId(project.id)}
                className={`project-item ${isSelected ? 'is-selected' : ''}`}
              >
                <div className="project-item__top">
                  <span className="project-item__id font-mono">
                    <Folder size={13} aria-hidden="true" />
                    <span>{project.index}</span>
                  </span>
                  <span className="project-item__scope font-mono">
                    {project.scopeBadge}
                  </span>
                </div>

                <h3 className="project-item__title">{project.title}</h3>
                <p className="project-item__desc">{project.shortDescription}</p>

                <div className="project-item__stack">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant={isSelected ? 'violet' : 'default'}>
                      {tech}
                    </Badge>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.section
            key={selectedProject.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="project-preview"
            aria-label={`Preview of ${selectedProject.title}`}
            aria-live="polite"
          >
            <div className="project-preview__header">
              <div>
                <p className="font-mono project-preview__label">
                  PREVIEW · {selectedProject.index}
                </p>
                <h4 className="project-preview__title">
                  {selectedProject.title}
                </h4>
              </div>
              <Badge variant="burgundy">{selectedProject.scopeBadge}</Badge>
            </div>

            <p className="project-preview__details">{selectedProject.details}</p>

            <div className="project-preview__capabilities">
              <p className="font-mono project-preview__subhead">
                KEY CAPABILITIES
              </p>
              <ul className="project-preview__list">
                {selectedProject.capabilities.map((cap) => (
                  <li key={cap} className="project-preview__list-item">
                    <span
                      className="project-preview__bullet"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-preview__footer">
              <span className="font-mono project-preview__stack-line">
                STACK: {selectedProject.stack.join(' / ')}
              </span>

              <button
                type="button"
                className="ui-btn ui-btn--secondary"
                onClick={() => onNavigateToProjects(selectedProject.id)}
              >
                <span>Open case study</span>
                <ArrowDownRight size={14} aria-hidden="true" />
              </button>
            </div>
          </motion.section>
        </AnimatePresence>
      </div>
    </Window>
  );
}
