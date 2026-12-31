import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { JOURNAL_DATA } from '../../data/portfolioData';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const ALL = 'All';

export function JournalSection() {
  const d = JOURNAL_DATA;
  const categories = [ALL, ...new Set(d.entries.map((e) => e.category))];
  const [filter, setFilter] = useState(ALL);
  const [openId, setOpenId] = useState(d.entries[0].id);

  const visible = d.entries.filter((e) => filter === ALL || e.category === filter);

  return (
    <section id="journal" className="section-block journal" aria-labelledby="journal-heading">
      <SectionHeader
        id="journal-heading"
        index={d.index}
        eyebrow={d.eyebrow}
        title={
          <>
            A notebook of{' '}
            <span className="text-editorial journal__emphasis">what I am learning</span>.
          </>
        }
        intro={d.intro}
        tone="burgundy"
      />

      <Reveal className="journal__filters" role="group" aria-label="Filter journal entries by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip font-mono ${filter === cat ? 'is-active' : ''}`}
            aria-pressed={filter === cat}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </Reveal>

      <ol className="journal__list">
        {visible.map((entry, i) => {
          const isOpen = openId === entry.id;
          const panelId = `journal-panel-${entry.id}`;
          return (
            <Reveal as="li" key={entry.id} className={`entry ${isOpen ? 'is-open' : ''}`} delay={i * 0.04}>
              <button
                type="button"
                className="entry__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : entry.id)}
              >
                <span className="entry__code font-mono">{entry.code}</span>
                <span className="entry__cat font-mono">{entry.category}</span>
                <span className="entry__main">
                  <span className="entry__title">{entry.title}</span>
                  <span className="entry__preview">{entry.preview}</span>
                </span>
                <Plus size={16} className="entry__icon" aria-hidden="true" />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-label={entry.title}
                    className="entry__panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="entry__panel-inner">
                      <p className="entry__side font-mono">
                        {entry.code} // {entry.category.toUpperCase()}
                      </p>
                      <div className="entry__body">
                        {entry.body.map((para) => (
                          <p key={para}>{para}</p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
