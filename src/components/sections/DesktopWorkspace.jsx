import { useState } from 'react';
import { LayoutGrid } from 'lucide-react';
import { CurrentLogWindow } from './CurrentLogWindow';
import { ProfileWindow } from './ProfileWindow';
import { ProjectsWindow } from './ProjectsWindow';

export function DesktopWorkspace({ onNavigate }) {
  const [focusedWindow, setFocusedWindow] = useState(null);
  const [collapsed, setCollapsed] = useState({
    profile: false,
    current: false,
    projects: false,
  });

  const handleToggleFocus = (key) => {
    setFocusedWindow((prev) => (prev === key ? null : key));
    setCollapsed((prev) => ({ ...prev, [key]: false }));
  };

  const handleToggleCollapse = (key) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="workspace"
      className="workspace-section"
      aria-labelledby="workspace-heading"
    >
      <div className="workspace-bar">
        <div className="workspace-bar__left">
          <h2 id="workspace-heading" className="font-mono workspace-bar__title">
            OVERVIEW · PROFILE, FOCUS, PROJECTS
          </h2>
        </div>

        <div className="workspace-bar__right">
          {focusedWindow && (
            <button
              type="button"
              className="ui-btn ui-btn--ghost font-mono"
              onClick={() => setFocusedWindow(null)}
            >
              <LayoutGrid size={14} aria-hidden="true" />
              <span>Reset layout</span>
            </button>
          )}
        </div>
      </div>

      <div
        className={`workspace-grid ${
          focusedWindow ? `workspace-grid--focused-${focusedWindow}` : ''
        }`}
      >
        <div className="workspace-col-left">
          <ProfileWindow
            isFocused={focusedWindow === 'profile'}
            isCollapsed={collapsed.profile}
            onToggleFocus={() => handleToggleFocus('profile')}
            onToggleCollapse={() => handleToggleCollapse('profile')}
          />

          <CurrentLogWindow
            isFocused={focusedWindow === 'current'}
            isCollapsed={collapsed.current}
            onToggleFocus={() => handleToggleFocus('current')}
            onToggleCollapse={() => handleToggleCollapse('current')}
          />
        </div>

        <div className="workspace-col-right">
          <ProjectsWindow
            isFocused={focusedWindow === 'projects'}
            isCollapsed={collapsed.projects}
            onToggleFocus={() => handleToggleFocus('projects')}
            onToggleCollapse={() => handleToggleCollapse('projects')}
            onNavigateToProjects={(id) => onNavigate(`project-${id}`)}
          />
        </div>
      </div>
    </section>
  );
}
