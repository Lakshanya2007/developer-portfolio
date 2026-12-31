import { motion } from 'framer-motion';
import { HERO_INTRO } from '../../data/portfolioData';

export function HomeHero() {
  return (
    <motion.section
      className="hero-intro"
      aria-labelledby="hero-headline"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-intro__grid">
        <div className="hero-intro__copy">
          <p className="text-eyebrow hero-intro__eyebrow">
            <span className="hero-intro__dot" aria-hidden="true" />
            {HERO_INTRO.eyebrow}
          </p>

          <h1 id="hero-headline" className="hero-intro__headline">
            {HERO_INTRO.headlineLead}{' '}
            <span className="text-editorial hero-intro__emphasis">
              {HERO_INTRO.headlineEmphasis}
            </span>{' '}
            {HERO_INTRO.headlineTrail}
          </h1>

          <p className="hero-intro__summary">{HERO_INTRO.summary}</p>
        </div>

        <dl className="hero-intro__meta" aria-label="Developer overview">
          {HERO_INTRO.metadata.map((item) => (
            <div key={item.label} className="hero-intro__meta-row">
              <dt className="font-mono hero-intro__meta-label">{item.label}</dt>
              <dd className="hero-intro__meta-value">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.section>
  );
}
