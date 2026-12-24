import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import SmartImage from './SmartImage';

/**
 * Tam ekran retro fotoğraf görüntüleyici.
 * images: [{ src, title, caption?, location?, meta? }]
 * dir: son geçiş yönü (1 = ileri, -1 = geri) — kaydırma animasyonu için
 * Klavye (← → ESC) kontrolleri App.jsx'teki global dinleyicide yönetilir.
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
      className="fixed inset-0 z-[60] flex flex-col bg-void/95 outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Fotoğraf görüntüleyici"
    >
      {/* Üst bar */}
      <div className="pwin-bar px-4 py-2 sm:px-6">
        <span className="font-retro text-xl leading-none text-gold">
          <span className="text-ink">{String(index + 1).padStart(2, '0')}</span> / {String(images.length).padStart(2, '0')}
        </span>
        <button
          id="lightbox-close"
          type="button"
          onClick={onClose}
          className="hud-btn bg-ink text-void hover:bg-ice hover:text-void"
          aria-label="Kapat"
        >
          <X size={14} /> <span className="hidden sm:inline">Kapat</span>
          <kbd className="kbd hidden border-pxshadow/30 bg-void/10 text-void sm:inline-flex">ESC</kbd>
        </button>
      </div>

      {/* Görsel */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-20"
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div
            key={image.src + index}
            custom={dir}
            variants={{
              enter: (d) => ({ opacity: 0, x: d * 48 }),
              center: { opacity: 1, x: 0 },
              exit: (d) => ({ opacity: 0, x: d * -48 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22, ease: 'easeOut' }}
            drag={multiple ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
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
                className="max-h-full max-w-full select-none border-2 border-panel-hi bg-deep object-contain p-1 shadow-[4px_4px_0_#070410]"
                onError={() => setFailedSrc(image.src)}
              />
            ) : (
              <SmartImage src="" alt={image.title || 'Görsel yer tutucu'} className="aspect-[3/2] w-full max-w-3xl border-2 border-panel-hi" />
            )}
          </motion.div>
        </AnimatePresence>

        {multiple && (
          <>
            <button
              id="lightbox-prev"
              type="button"
              onClick={onPrev}
              className="hud-btn absolute left-3 top-1/2 hidden size-11 -translate-y-1/2 justify-center p-0 sm:left-5 sm:inline-flex"
              aria-label="Önceki fotoğraf"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              id="lightbox-next"
              type="button"
              onClick={onNext}
              className="hud-btn absolute right-3 top-1/2 hidden size-11 -translate-y-1/2 justify-center p-0 sm:right-5 sm:inline-flex"
              aria-label="Sonraki fotoğraf"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* Alt bilgi */}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t-2 border-panel-hi bg-deep px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <p className="pixel-heading font-display text-lg font-bold text-ink">{image.title || image.caption}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 font-sans text-xs text-mute">
            {image.location && (
              <span className="flex items-center gap-1">
                <MapPin size={11} className="text-coral" /> {image.location}
              </span>
            )}
            {image.category && <span className="tag">{image.category}</span>}
          </p>
        </div>
        {image.meta && <p className="font-mono text-[11px] text-mute">{image.meta}</p>}
        {multiple && (
          <div className="flex w-full justify-center gap-3 sm:hidden">
            <button type="button" onClick={onPrev} className="hud-btn" aria-label="Önceki">
              <ChevronLeft size={16} />
            </button>
            <button type="button" onClick={onNext} className="hud-btn" aria-label="Sonraki">
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
