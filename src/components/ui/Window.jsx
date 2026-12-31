import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Maximize2, Minimize2 } from 'lucide-react';

export function Window({
  id,
  title,
  indexLabel,
  statusLabel,
  accent = 'neutral',
  isFocused = false,
  isCollapsed = false,
  onToggleFocus,
  onToggleCollapse,
  className = '',
  children,
}) {
  return (
    <motion.article
      id={id}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'ui-window',
        `ui-window--${accent}`,
        isFocused ? 'ui-window--focused' : '',
        isCollapsed ? 'ui-window--collapsed' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={title}
    >
      <header className="ui-window__bar">
        <div className="ui-window__title-group">
          <span className="ui-window__glyph" aria-hidden="true" />
          <span className="ui-window__filename font-mono">{title}</span>
          {indexLabel && (
            <span className="ui-window__index font-mono">{indexLabel}</span>
          )}
        </div>

        <div className="ui-window__controls">
          {statusLabel && (
            <span className="ui-window__status font-mono">{statusLabel}</span>
          )}

          {onToggleCollapse && (
            <button
              type="button"
              className="ui-window__control-btn"
              onClick={onToggleCollapse}
              aria-expanded={!isCollapsed}
              aria-label={isCollapsed ? `Expand ${title} body` : `Collapse ${title} body`}
              title={isCollapsed ? 'Expand window' : 'Collapse window'}
            >
              {isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            </button>
          )}

          {onToggleFocus && (
            <button
              type="button"
              className="ui-window__control-btn"
              onClick={onToggleFocus}
              aria-pressed={isFocused}
              aria-label={isFocused ? `Restore ${title} size` : `Focus ${title}`}
              title={isFocused ? 'Restore grid view' : 'Focus window'}
            >
              {isFocused ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          )}
        </div>
      </header>

      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            key="window-body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="ui-window__body"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
