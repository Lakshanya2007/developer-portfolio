import { useState } from 'react';
import { TOOLKIT_DATA } from '../../data/portfolioData';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function ToolkitSection() {
  const d = TOOLKIT_DATA;
  const [active, setActive] = useState(null);

  return (
    <section id="toolkit" className="section-block toolkit" aria-labelledby="toolkit-heading">
      <SectionHeader
        id="toolkit-heading"
        index={d.index}
        eyebrow={d.eyebrow}
        title="The technologies I work with."
        intro={d.intro}
      />

      <div className="toolkit__grid">
        {d.groups.map((group, gi) => (
          <Reveal
            as="section"
            key={group.id}
            className={`tk-group tk-group--${group.accent}`}
            delay={gi * 0.07}
            aria-labelledby={`tk-${group.id}`}
          >
            <header className="tk-group__head">
              <span className="tk-group__id font-mono">{group.id}</span>
              <h3 id={`tk-${group.id}`} className="tk-group__title">
                {group.title}
              </h3>
              <span className="tk-group__count font-mono">{String(group.items.length).padStart(2, '0')}</span>
            </header>

            <ul className="tk-group__list">
              {group.items.map((item, i) => {
                const key = `${group.id}-${item.name}`;
                return (
                  <li
                    key={key}
                    className={`tk-item ${active === key ? 'is-active' : ''}`}
                    onMouseEnter={() => setActive(key)}
                    onMouseLeave={() => setActive(null)}
                  >
                    <div className="tk-item__row">
                      <span className="tk-item__num font-mono">
                        {group.id}.{String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="tk-item__name">{item.name}</span>
                    </div>
                    {item.usedIn && (
                      <p className="tk-item__used font-mono">
                        Used in: {item.usedIn.join(', ')}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
