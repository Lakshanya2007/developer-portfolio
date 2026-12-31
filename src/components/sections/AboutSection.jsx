
import { ABOUT_DATA } from '../../data/portfolioData';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutSection() {
  const d = ABOUT_DATA;

  return (
    <section
      id="about"
      className="section-block about about--compact"
      aria-labelledby="about-heading"
    >
      <SectionHeader
        id="about-heading"
        index={d.index}
        eyebrow={d.eyebrow}
        title={
          <>
            {d.headlineLead}{' '}
            <span className="text-editorial about__emphasis">
              {d.headlineEmphasis}
            </span>
          </>
        }
      />

      <div className="about__grid">
        <Reveal className="about__lede">
          <p className="about__intro">{d.headlineTrail}</p>

          <div className="about__focus" aria-label="Focus map">
            <p className="text-eyebrow">FOCUS MAP</p>

            <ol className="focus-map">
              {d.focusMap.map((row, i) => (
                <li key={row.label} className="focus-map__row">
                  <span className="focus-map__num font-mono">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="focus-map__main">
                    <p className="focus-map__label">{row.label}</p>
                    <p className="focus-map__note">{row.note}</p>
                  </div>

                  <ul className="focus-map__items">
                    {row.items.map((item) => (
                      <li key={item} className="ui-badge ui-badge--violet">
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal className="about__side" delay={0.1}>
          <dl className="profile-grid">
            {d.profileGrid.map((cell) => (
              <div key={cell.label} className="profile-grid__cell">
                <dt className="font-mono">{cell.label}</dt>
                <dd>{cell.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
