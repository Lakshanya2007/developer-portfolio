import { Reveal } from './Reveal';

export function SectionHeader({ id, index, eyebrow, title, intro, tone = 'violet' }) {
  return (
    <Reveal className={`section-header section-header--${tone}`}>
      <div className="section-header__rail" aria-hidden="true">
        <span className="section-header__index font-mono">{index}</span>
        <span className="section-header__line" />
      </div>
      <div className="section-header__body">
        <p className="text-eyebrow">{eyebrow}</p>
        <h2 id={id} className="section-header__title">
          {title}
        </h2>
        {intro && <p className="section-header__intro">{intro}</p>}
      </div>
    </Reveal>
  );
}
