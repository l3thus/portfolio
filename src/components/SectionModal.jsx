import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import DynamicIcon from './DynamicIcon';
import { icons } from '../utils/icons';

const { ArrowLeft } = icons;

const ACCENT_TEXT = {
  ice: 'text-ice',
  rose: 'text-rose',
  gold: 'text-gold',
  mint: 'text-mint',
};

/** Bir bölüm açıldığında açılan retro konsol penceresi. */
export default function SectionModal({ mode, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => dialogRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id);
  }, []);

  const accentClass = ACCENT_TEXT[mode.accent] || 'text-neon-ink';

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-stretch justify-center bg-void/80 p-0 backdrop-blur-[2px] sm:p-5 lg:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.section
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="section-title"
        className="console-panel flex w-full max-w-5xl flex-col overflow-hidden outline-none"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <header className="flex items-center justify-between gap-4 border-b-2 border-border bg-deep/95 px-4 py-3 sm:px-6 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <button
              id="section-back"
              type="button"
              onClick={onClose}
              className="btn-quiet shrink-0"
              aria-label="Lobiye dön"
            >
              <ArrowLeft size={15} />
              <span className="hidden sm:inline">Lobi</span>
            </button>
            <DynamicIcon name={mode.icon} size={18} className={`hidden sm:block ${accentClass}`} />
            <div className="min-w-0">
              <span className="hidden font-mono text-[11px] uppercase text-mute sm:block">
                SLOT {mode.code}
              </span>
              <h2 id="section-title" className="truncate font-display text-lg font-bold leading-tight text-ink sm:text-xl">
                {mode.title}
              </h2>
            </div>
          </div>
          <kbd className="kbd hidden sm:inline-flex">Esc</kbd>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-panel px-5 py-6 sm:px-8 sm:py-8">
          {children}
        </div>
      </motion.section>
    </motion.div>
  );
}
