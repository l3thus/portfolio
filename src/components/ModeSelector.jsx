import DynamicIcon from './DynamicIcon';
import { icons } from '../utils/icons';

const { Terminal, Star, ChevronRight } = icons;

const ACCENT_ICON = {
  ice: 'text-ice border-ice/45',
  rose: 'text-rose border-rose/45',
  gold: 'text-gold border-gold/45',
  mint: 'text-mint border-mint/45',
};

const ACCENT_IDLE = 'text-mute border-border group-hover:text-ink group-hover:border-border';

/** Sol sütun: retro konsol mod seçim penceresi. */
export default function ModeSelector({ modes, selected, onSelect, onOpen, cardRefs }) {
  return (
    <div className="console-panel overflow-hidden">
      <div className="console-bar">
        <span className="flex items-center gap-1.5 text-ink/85">
          <Terminal size={12} className="text-neon-ink" />
          MOD SEÇİMİ // 0{modes.length}
        </span>
        <span className="font-mono text-[11px] text-mute">P1</span>
      </div>

      <div className="divide-y divide-border/70 p-1.5" role="listbox" aria-label="Bölümler">
        {modes.map((mode, i) => {
          const active = i === selected;
          const accent = mode.accent || 'ice';
          return (
            <button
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
              className={`group flex w-full items-start gap-3 border-2 px-3 py-2.5 text-left outline-none transition-colors duration-100 ${
                active
                  ? 'border-neon-ink/70 bg-panel-hi'
                  : 'border-transparent bg-transparent hover:border-border hover:bg-panel/80'
              }`}
            >
              <span
                aria-hidden="true"
                className={`mt-2.5 hidden w-3 shrink-0 font-mono text-[11px] leading-none text-gold lg:inline-block ${
                  active ? 'animate-pixel-blink opacity-100' : 'opacity-0'
                }`}
              >
                ▶
              </span>

              <span
                className={`grid size-9 shrink-0 place-items-center border bg-deep transition-colors ${
                  active ? `${ACCENT_ICON[accent]} animate-pixel-hop` : ACCENT_IDLE
                }`}
              >
                <DynamicIcon name={mode.icon} size={18} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`truncate font-display text-[15px] font-bold leading-snug ${
                        active ? 'text-ink' : 'text-ink/85 group-hover:text-ink'
                      }`}
                    >
                      {mode.title}
                    </span>
                    {mode.badge && (
                      <span className="inline-flex shrink-0 items-center gap-1 border border-gold/50 bg-deep px-1.5 py-0.5 font-mono text-[11px] leading-none text-gold">
                        <Star size={10} />
                        <span className="hidden sm:inline">Öne çıkan</span>
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-mute">
                    {mode.code}
                  </span>
                </div>
                <p className="mt-0.5 font-sans text-xs text-mute sm:text-[13px]">{mode.tagline}</p>
                <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-ink/75 lg:hidden">
                  {mode.summary}
                </p>
              </div>

              <ChevronRight
                size={16}
                className={`mt-2.5 shrink-0 transition-opacity ${
                  active ? 'text-neon-ink opacity-100' : 'text-mute opacity-0 group-hover:opacity-60'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
