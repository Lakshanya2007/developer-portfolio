import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Info } from 'lucide-react';
import { PROJECTS_DATA, PROJECT_CASES } from '../../data/portfolioData';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { BankVisual } from '../visuals/BankVisual';
import { RecruitmentVisual } from '../visuals/RecruitmentVisual';
import { SmartWheelVisual } from '../visuals/SmartWheelVisual';

const VISUALS = {
  smartwheel: SmartWheelVisual,
  recruitment: RecruitmentVisual,
  bank: BankVisual,
};

function ProjectCase({ project, flip }) {
  const [open, setOpen] = useState(false);
  const info = PROJECT_CASES[project.id];
  const Visual = VISUALS[info.visual];
  const panelId = `case-panel-${project.id}`;
  const badgeVariant = info.accent === 'burgundy' ? 'burgundy' : 'violet';

  return (
    <Reveal
      as="article"
      id={`project-${project.id}`}
      className={`case case--${info.accent} ${flip ? 'case--flip' : ''}`}
      aria-labelledby={`title-${project.id}`}
    >
      <div className="case__top font-mono">
        <span className="case__code">{info.code}</span>
        <span className="case__kicker">{info.kicker}</span>
        <span className="case__status">{info.status}</span>
      </div>

      <div className="case__layout">
        <figure className="case__figure">
          <div className="case__visual" tabIndex={0} role="group" aria-label={`${project.title} illustrative diagram (scrollable on small screens)`}>
            <div className="case__visual-inner">
              <Visual />
            </div>
          </div>
          <figcaption className="case__caption font-mono">
            <Info size={12} aria-hidden="true" />
            <span>{info.visualCaption}</span>
          </figcaption>
        </figure>

        <div className="case__info">
          <p className="case__index font-mono" aria-hidden="true">
            {project.index}
          </p>
          <h3 id={`title-${project.id}`} className="case__title">
            {project.title}
          </h3>
          <p className="case__summary">{info.summary}</p>

          <dl className="case__meta">
            <div>
              <dt className="font-mono">TYPE</dt>
              <dd>{info.type}</dd>
            </div>
            <div>
              <dt className="font-mono">STACK</dt>
              <dd>{project.stack.join(' · ')}</dd>
            </div>
          </dl>

          <div className="case__tags">
            {project.stack.map((tech) => (
              <Badge key={tech} variant={badgeVariant}>
                {tech}
              </Badge>
            ))}
          </div>

          <div className="case__actions">
            <button
              type="button"
              className="ui-btn ui-btn--secondary case__toggle"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((v) => !v)}
            >
              <span>{open ? 'Hide case study' : 'Read case study'}</span>
              <ChevronDown size={14} aria-hidden="true" className={open ? 'is-rotated' : ''} />
            </button>
            {info.repoUrl && (
              <a className="ui-link font-mono" href={info.repoUrl} target="_blank" rel="noopener noreferrer">
                Repository <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
            {info.liveUrl && (
              <a className="ui-link font-mono" href={info.liveUrl} target="_blank" rel="noopener noreferrer">
                Live demo <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            role="region"
            aria-label={`${project.title} case study`}
            className="case__panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="case__panel-grid">
              <section>
                <h4 className="case__panel-title font-mono">IMPLEMENTED</h4>
                <ul className="case__checks">
                  {info.implemented.map((item) => (
                    <li key={item}>
                      <span className="case__check" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="case__panel-title font-mono">HOW IT FLOWS</h4>
                <ol className="case__steps">
                  {info.workflow.map((step, i) => (
                    <li key={step.label}>
                      <span className="case__step-num font-mono">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <p className="case__step-label">{step.label}</p>
                        <p className="case__step-text">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="case__scope">
                <h4 className="case__panel-title font-mono">SCOPE AND LIMITS</h4>
                <p>{info.scope}</p>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-block projects" aria-labelledby="projects-heading">
      <SectionHeader
        id="projects-heading"
        index="02"
        eyebrow="PROJECTS // CASE STUDIES"
        title="Three projects, each built around a different engineering problem."
        intro="Visuals below are illustrative diagrams drawn for this portfolio, not screenshots. Each project is labelled with its real scope."
        tone="burgundy"
      />
      <div className="projects__list">
        {PROJECTS_DATA.map((project, i) => (
          <ProjectCase key={project.id} project={project} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
