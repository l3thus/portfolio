import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { ModePixelIcon } from './PixelIcons';

/** Bir mod açıldığında masaüstü üzerinde açılan retro OS pencere kabuğu. */
export default function SectionModal({ mode, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => dialogRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-stretch justify-center bg-void/72 p-0 backdrop-blur-[2px] sm:p-4 lg:p-6"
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
        className="pwin flex w-full max-w-6xl flex-col overflow-hidden outline-none"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        {/* Pencere başlık çubuğu */}
        <header className="pwin-bar gap-3 px-3 py-2 sm:px-4 sm:py-2.5">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              id="section-back"
              type="button"
              onClick={onClose}
              className="hud-btn shrink-0 bg-ink text-void hover:bg-ice hover:text-void"
              aria-label="Lobiye dön"
            >
              <ArrowLeft size={14} />
              <span className="hidden sm:inline">Lobi</span>
              <kbd className="kbd hidden border-pxshadow/30 bg-void/10 text-void sm:inline-flex">ESC</kbd>
            </button>
            <ModePixelIcon id={mode.id} size={22} className="hidden shrink-0 sm:block" />
            <div className="min-w-0">
              <p className="truncate font-mono text-[10px] tracking-wider text-ice">
                MOD {mode.code} // {mode.tagline}
              </p>
              <h2 id="section-title" className="truncate font-display text-base font-bold leading-tight text-ink sm:text-xl">
                {mode.title}
              </h2>
            </div>
          </div>
          <span className="hidden shrink-0 gap-1 sm:flex" aria-hidden="true">
            <span className="pwin-nub">_</span>
            <span className="pwin-nub">□</span>
            <span className="pwin-nub">×</span>
          </span>
        </header>

        {/* İçerik */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-panel/95 px-4 py-5 sm:px-7 sm:py-7">
          {children}
        </div>
      </motion.section>
    </motion.div>
  );
}
