import { AnimatePresence, motion } from 'framer-motion';
import { icons } from '../utils/icons';
import { profile } from '../data/portfolioData';

const { Star, Check, Close, Music } = icons;

/** Alt retro konsol ipucu çubuğu + mobil müzik tuşu + gizli başarımlar çekmecesi. */
export default function HintBar({
  context = 'lobby',
  eggsFound = [],
  eggsTotal = 3,
  eggsList = [],
  eggsOpen = false,
  onToggleEggs,
  musicOn = false,
  onToggleMusic,
}) {
  const hints =
    context === 'lightbox'
      ? [
          [['←', '→'], 'Gezin'],
          [['Esc'], 'Kapat'],
        ]
      : context === 'section'
        ? [[['Esc'], 'Lobiye dön']]
        : [
            [['↑', '↓'], 'Seç'],
            [['Enter'], 'Aç'],
            [['Esc'], 'Geri'],
          ];

  return (
    <footer className="relative z-20 shrink-0 px-4 pb-3 sm:px-6 sm:pb-4">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 border-t-2 border-border/70 pt-3">
        <div className="hidden items-center gap-4 md:flex" aria-label="Klavye kısayolları">
          {hints.map(([keys, label]) => (
            <span key={label} className="flex items-center gap-1.5">
              <span className="flex gap-1">
                {keys.map((k) => (
                  <kbd key={k} className="kbd">
                    {k}
                  </kbd>
                ))}
              </span>
              <span className="font-mono text-[11px] text-mute">{label}</span>
            </span>
          ))}
        </div>
        <p className="font-sans text-xs text-mute md:hidden">Bölüme dokun</p>

        <div className="relative flex shrink-0 items-center gap-2 sm:gap-3">
          <AnimatePresence>
            {eggsOpen && (
              <motion.div
                id="eggs-popover"
                role="dialog"
                aria-label="Gizli başarımlar"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.14 }}
                className="console-panel absolute bottom-10 right-0 z-30 w-72 overflow-hidden sm:w-80"
              >
                <div className="console-bar">
                  <span className="flex items-center gap-1.5 text-gold">
                    <Star size={12} />
                    GİZLİ BAŞARIMLAR ({eggsFound.length}/{eggsTotal})
                  </span>
                  <button
                    type="button"
                    onClick={onToggleEggs}
                    className="text-mute hover:text-ink"
                    aria-label="Kapat"
                  >
                    <Close size={13} />
                  </button>
                </div>
                <ul className="divide-y divide-border/60 p-2">
                  {eggsList.map((egg) => {
                    const unlocked = eggsFound.includes(egg.id);
                    return (
                      <li key={egg.id} className="flex items-start gap-2.5 px-2 py-2">
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center border ${
                            unlocked
                              ? 'border-mint/60 bg-deep text-mint'
                              : 'border-border bg-deep text-mute/70'
                          }`}
                        >
                          {unlocked ? <Check size={11} /> : <Star size={10} />}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`font-display text-xs font-bold ${
                              unlocked ? 'text-gold' : 'text-ink/80'
                            }`}
                          >
                            {unlocked ? egg.title : '???'}
                          </p>
                          <p className="mt-0.5 font-sans text-xs text-mute">{egg.hint}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            id="hud-music-toggle-mobile"
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicOn}
            aria-label={musicOn ? 'Müziği durdur' : 'Piksel müziği aç'}
            className={`inline-flex items-center gap-1.5 border border-border bg-deep px-2 py-1 font-mono text-[11px] transition-colors sm:hidden ${
              musicOn ? 'border-gold/60 text-gold' : 'text-ink/90'
            }`}
          >
            <Music size={12} className={musicOn ? 'text-gold' : 'text-mute'} />
            <span>{musicOn ? 'Çalıyor' : 'Müzik'}</span>
          </button>

          <button
            id="eggs-toggle"
            type="button"
            onClick={onToggleEggs}
            aria-expanded={eggsOpen}
            aria-controls="eggs-popover"
            className={`inline-flex items-center gap-1.5 border border-border bg-deep px-2 py-1 font-mono text-[11px] tabular-nums transition-colors hover:border-gold/70 ${
              eggsFound.length === eggsTotal ? 'border-gold/60 text-gold' : 'text-ink/90'
            }`}
            title="Gizli başarımlar"
          >
            <Star size={12} className="text-gold" />
            <span>
              {eggsFound.length}/{eggsTotal}
            </span>
          </button>

          <p className="hidden font-mono text-[11px] text-mute sm:block">
            {profile.name} · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
