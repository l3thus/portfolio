import { motion } from 'framer-motion';
import { ModePixelIcon } from './PixelIcons';

/** Sol sütundaki retro OS "Mod Seçimi" penceresi (4 seçilebilir slot). */
export default function ModeSelector({ modes, selected, onSelect, onOpen, cardRefs }) {
  return (
    <div className="pwin flex flex-col">
      <div className="pwin-bar">
        <span className="pwin-title">
          <span className="inline-block size-2 bg-ice" aria-hidden="true" />
          Mod Seçimi // {modes.length} Bölüm
        </span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="pwin-nub">_</span>
          <span className="pwin-nub">□</span>
        </span>
      </div>

      <div className="flex flex-col gap-2 p-2.5 sm:p-3" role="listbox" aria-label="Bölümler">
        {modes.map((mode, i) => {
          const active = i === selected;
          return (
            <motion.button
              key={mode.id}
              id={`mode-card-${mode.id}`}
              ref={(el) => (cardRefs.current[i] = el)}
              data-mode-card="true"
              type="button"
              role="option"
              aria-selected={active}
              onMouseEnter={() => onSelect(i)}
              onFocus={() => onSelect(i)}
              onClick={() => onOpen(i)}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.06 * i + 0.05, duration: 0.25, ease: 'easeOut' }}
              className={`group relative flex w-full items-center gap-3 border-2 px-3 py-2.5 text-left outline-none transition-colors duration-100 sm:gap-3.5 sm:px-3.5 [@media(min-height:820px)]:py-3.5 ${
                active
                  ? 'border-ice bg-panel-hi/95 shadow-[inset_0_0_16px_rgb(168_85_247/0.22),2px_2px_0_#070410]'
                  : 'border-pxshadow bg-deep/75 hover:border-neon/70 hover:bg-panel-hi/55'
              }`}
            >
              {/* Seçim oku */}
              <span
                aria-hidden="true"
                className={`w-3 shrink-0 font-retro text-xl leading-none transition-opacity ${
                  active ? 'text-ice opacity-100' : 'text-mute opacity-0 group-hover:opacity-60'
                }`}
              >
                ▶
              </span>

              <span
                className={`grid size-10 shrink-0 place-items-center border-2 border-pxshadow transition-transform duration-100 [@media(min-height:820px)]:size-11 ${
                  active ? 'bg-panel text-ink -translate-y-0.5' : 'bg-void/60'
                }`}
              >
                <ModePixelIcon id={mode.id} size={28} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className={`font-retro text-base leading-none ${active ? 'text-ice' : 'text-mute'}`}>
                    {mode.code} //
                  </span>
                  {mode.badge && (
                    <span className="border border-gold/60 bg-gold/15 px-1.5 py-px font-mono text-[9px] font-semibold tracking-wider text-gold">
                      ★ {mode.badge}
                    </span>
                  )}
                </div>
                <h3
                  className={`mt-0.5 truncate font-display text-[15px] font-bold leading-snug [@media(min-height:820px)]:text-base ${
                    active ? 'text-ink' : 'text-ink/85 group-hover:text-ink'
                  }`}
                >
                  {mode.title}
                </h3>
                <p className="truncate font-sans text-xs text-mute">{mode.tagline}</p>
                {/* Mobilde Inspector gizli olduğundan kısa özet kartta görünür */}
                <p className="mt-1.5 font-sans text-[13px] leading-snug text-ink/80 lg:hidden">{mode.summary}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
