import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { CURRENT_LOG_ENTRIES } from '../../data/portfolioData';
import { Window } from '../ui/Window';

export function CurrentLogWindow({
  isFocused,
  isCollapsed,
  onToggleFocus,
  onToggleCollapse,
}) {
  const [expandedId, setExpandedId] = useState(CURRENT_LOG_ENTRIES[0].id);

  const toggleEntry = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <Window
      id="window-current-log"
      title="Current focus"
      indexLabel="02 · Learning"
      statusLabel={`${CURRENT_LOG_ENTRIES.length} AREAS`}
      accent="burgundy"
      isFocused={isFocused}
      isCollapsed={isCollapsed}
      onToggleFocus={onToggleFocus}
      onToggleCollapse={onToggleCollapse}
      className="workspace-window--log"
    >
      <div className="log-stream">
        <p className="font-mono log-stream__caption">
          What I am currently learning and practising.
        </p>

        <ol className="log-stream__list">
          {CURRENT_LOG_ENTRIES.map((entry) => {
            const isExpanded = expandedId === entry.id;

            return (
              <li
                key={entry.id}
                className={`log-entry ${isExpanded ? 'is-expanded' : ''}`}
              >
                <button
                  type="button"
                  className="log-entry__trigger"
                  onClick={() => toggleEntry(entry.id)}
                  aria-expanded={isExpanded}
                >
                  <span className="log-entry__meta font-mono">
                    <span className="log-entry__code">{entry.code}</span>
                    <span className="log-entry__area">{entry.area}</span>
                  </span>

                  <span className="log-entry__main">
                    <span className="log-entry__title">{entry.title}</span>
                    <span className="log-entry__right">
                      <span className="log-entry__status font-mono">
                        {entry.status}
                      </span>
                      <ChevronRight
                        size={14}
                        className={`log-entry__chevron ${isExpanded ? 'is-rotated' : ''}`}
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="log-entry__note-wrap"
                    >
                      <p className="log-entry__note">{entry.note}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </Window>
  );
}
