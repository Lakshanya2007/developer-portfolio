import { ArrowUpRight, GitBranch } from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolioData';
import { Badge } from '../ui/Badge';
import { Window } from '../ui/Window';

export function ProfileWindow({
  isFocused,
  isCollapsed,
  onToggleFocus,
  onToggleCollapse,
}) {
  return (
    <Window
      id="window-profile"
      title={PROFILE_DATA.fileName}
      indexLabel={PROFILE_DATA.indexLabel}
      statusLabel="ACTIVE"
      accent="violet"
      isFocused={isFocused}
      isCollapsed={isCollapsed}
      onToggleFocus={onToggleFocus}
      onToggleCollapse={onToggleCollapse}
      className="workspace-window--profile"
    >
      <div className="profile-card">
        <div className="profile-card__header">
          <p className="font-mono profile-card__role">{PROFILE_DATA.subtitle}</p>
          <h2 className="profile-card__name">{PROFILE_DATA.name}</h2>
          <p className="profile-card__tagline text-editorial">
            {PROFILE_DATA.tagline}
          </p>
        </div>

        <p className="profile-card__bio">{PROFILE_DATA.bio}</p>

        <div className="profile-card__tags" aria-label="Focus areas">
          {PROFILE_DATA.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        <div className="profile-card__footer">
          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-btn ui-btn--primary profile-card__github"
          >
            <GitBranch size={15} aria-hidden="true" />
            <span>{PROFILE_DATA.githubLabel}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Window>
  );
}
