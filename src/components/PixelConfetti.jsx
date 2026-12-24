import { AnimatePresence, motion } from 'framer-motion';
import { icons } from '../utils/icons';

const { Star } = icons;

const PALETTE = ['#b794f6', '#7dd3fc', '#fbbf24', '#6ee7b7', '#f472b6'];

// Render sırasında Math.random kullanmamak için deterministik piksel konfeti listesi
const CONFETTI_PIECES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: ((i * 37 + 9) % 94) + 3,
  delay: ((i * 19) % 10) * 0.08,
  duration: 1.45 + ((i * 7) % 6) * 0.14,
  size: i % 3 === 0 ? 8 : 6,
  color: PALETTE[i % PALETTE.length],
}));

/** Konami kodu piksel konfetisi ve gizli başarım bildirimi. */
export default function PixelConfetti({ konamiActive, toast }) {
  return (
    <>
      {konamiActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
        >
          {CONFETTI_PIECES.map((piece) => (
            <span
              key={piece.id}
              className="animate-confetti-fall absolute top-0"
              style={{
                left: `${piece.left}%`,
                width: `${piece.size}px`,
                height: `${piece.size}px`,
                backgroundColor: piece.color,
                animationDelay: `${piece.delay}s`,
                animationDuration: `${piece.duration}s`,
              }}
            />
          ))}
        </div>
      )}

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 top-16 z-[75] flex justify-center sm:top-20"
      >
        <AnimatePresence mode="wait">
          {toast && (
            <motion.div
              key={toast.id}
              id="easter-egg-toast"
              role="status"
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="console-panel flex max-w-sm items-center gap-3 border-gold/80 bg-panel/95 px-4 py-2.5"
            >
              <span className="grid size-8 shrink-0 place-items-center border border-gold/60 bg-deep text-gold">
                <Star size={16} />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-xs font-bold text-gold">{toast.title}</p>
                <p className="truncate font-sans text-xs text-ink/90">{toast.subtitle}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
