import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SmartImage from './SmartImage';
import { icons } from '../utils/icons';

const { Close, ChevronLeft, ChevronRight, MapPin } = icons;

/**
 * Tam ekran sade fotoğraf görüntüleyici.
 * Klavye (← → Esc) kontrolleri App.jsx içindeki global dinleyicide yönetilir.
 */
export default function Lightbox({ images, index, dir = 0, onClose, onPrev, onNext }) {
  const image = images[index];
  const dialogRef = useRef(null);
  const [failedSrc, setFailedSrc] = useState(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => dialogRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id);
  }, []);

  const multiple = images.length > 1;
  const showPlaceholder = !image.src || failedSrc === image.src;

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 z-[60] flex flex-col bg-void/96 outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Fotoğraf görüntüleyici"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border/70 px-4 py-3 sm:px-6">
        <span className="font-mono text-xs tabular-nums text-mute">
          <span className="text-ink">{String(index + 1).padStart(2, '0')}</span> / {String(images.length).padStart(2, '0')}
        </span>
        <button
          id="lightbox-close"
          type="button"
          onClick={onClose}
          className="btn-quiet"
          aria-label="Kapat"
        >
          <Close size={15} />
          <span className="hidden sm:inline">Kapat</span>
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-5 sm:px-20"
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div
            key={image.id || `${(image.src || '').slice(0, 64)}-${index}`}
            custom={dir}
            variants={{
              enter: (d) => ({ opacity: 0, x: d * 40 }),
              center: { opacity: 1, x: 0 },
              exit: (d) => ({ opacity: 0, x: d * -40 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2, ease: 'easeOut' }}
            drag={multiple ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) onNext();
              else if (info.offset.x > 60) onPrev();
            }}
            className="flex h-full max-h-full w-full items-center justify-center"
          >
            {!showPlaceholder ? (
              <img
                src={image.src}
                alt={image.title || ''}
                draggable={false}
                className="max-h-full max-w-full select-none border border-border/70 bg-deep object-contain"
                onError={() => setFailedSrc(image.src)}
              />
            ) : (
              <SmartImage src="" alt={image.title || 'Görsel yer tutucu'} className="aspect-[3/2] w-full max-w-3xl border border-border/70" />
            )}
          </motion.div>
        </AnimatePresence>

        {multiple && (
          <>
            <button
              id="lightbox-prev"
              type="button"
              onClick={onPrev}
              className="btn-quiet absolute left-3 top-1/2 hidden size-10 -translate-y-1/2 p-0 sm:left-5 sm:inline-flex"
              aria-label="Önceki fotoğraf"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              id="lightbox-next"
              type="button"
              onClick={onNext}
              className="btn-quiet absolute right-3 top-1/2 hidden size-10 -translate-y-1/2 p-0 sm:right-5 sm:inline-flex"
              aria-label="Sonraki fotoğraf"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t border-border/70 px-4 py-3.5 sm:px-6">
        <div className="min-w-0">
          <p className="font-display text-base font-bold text-ink">{image.title || image.caption}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 font-sans text-xs text-mute">
            {image.category && <span>{image.category}</span>}
            {image.location && (
              <span className="inline-flex items-center gap-1">
                {image.category && <span>·</span>}
                <MapPin size={11} /> {image.location}
              </span>
            )}
          </p>
        </div>
        {image.meta && <p className="font-mono text-[11px] text-mute">{image.meta}</p>}
        {multiple && (
          <div className="flex w-full justify-center gap-3 sm:hidden">
            <button type="button" onClick={onPrev} className="btn-quiet" aria-label="Önceki">
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={onNext} className="btn-quiet" aria-label="Sonraki">
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
