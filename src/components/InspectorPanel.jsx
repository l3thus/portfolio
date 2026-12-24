import { AnimatePresence, motion } from 'framer-motion';
import SkillBar from './SkillBar';
import SmartImage from './SmartImage';
import PixelCat from './PixelCat';
import DynamicIcon from './DynamicIcon';
import { getIcon } from '../utils/icons';
import { photography, gameJam, projects, lounge, profile } from '../data/portfolioData';
import { ModePixelIcon } from './PixelIcons';

const STAT_TONES = ['neon', 'ice', 'gold'];

/* Her mod için retro çerçeveli canlı önizleme */
function Preview({ mode }) {
  switch (mode.id) {
    case 'software':
      return (
        <div className="flex h-full flex-col justify-between p-3.5 font-mono text-[11px] leading-5 [@media(min-height:820px)]:p-5 [@media(min-height:820px)]:text-[12px] [@media(min-height:820px)]:leading-6">
          <div>
            <p><span className="text-magenta">const</span> <span className="text-ink">burak</span> = {'{'}</p>
            <p className="pl-4"><span className="text-mute">rol:</span> <span className="text-ice">'{profile.role}'</span>,</p>
            <p className="pl-4">
              <span className="text-mute">stack:</span> [{projects[0]?.tags.slice(0, 3).map((t, i) => (
                <span key={t}><span className="text-gold">'{t}'</span>{i < 2 ? ', ' : ''}</span>
              ))}],
            </p>
            <p className="pl-4"><span className="text-mute">projeler:</span> <span className="text-neon">{projects.length}</span>,</p>
            <p>{'}'};</p>
          </div>
          <p className="text-mute">
            <span className="text-ice">C:\&gt;</span> npm run build{' '}
            <span className="inline-block h-3.5 w-2 translate-y-0.5 animate-blink-cursor bg-magenta" />
          </p>
        </div>
      );
    case 'photography':
      return (
        <div className="grid h-full grid-cols-3 gap-2 bg-void/60 p-2">
          {photography.photos.slice(0, 3).map((p, i) => (
            <div key={p.src + i} className="overflow-hidden border-2 border-panel-hi bg-deep p-1">
              <SmartImage src={p.src} alt={p.title} className="h-full" />
            </div>
          ))}
        </div>
      );
    case 'gamejam':
      return (
        <div className="relative h-full">
          <SmartImage src={gameJam.cover} alt={gameJam.title} className="h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-void/95 via-void/30 to-transparent" />
          <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-gold">★ FEATURED QUEST</p>
              <p className="pixel-heading truncate font-display text-lg font-bold text-ink">{gameJam.title}</p>
            </div>
            <span className="shrink-0 border border-ice/40 bg-deep/85 px-2 py-0.5 font-mono text-[10px] text-ice">
              {gameJam.engine} · {gameJam.duration}
            </span>
          </div>
        </div>
      );
    case 'lounge':
    default:
      return (
        <div className="grid h-full grid-cols-2 gap-2 p-2">
          {lounge.hobbies.slice(0, 2).map((h) => {
            const Icon = getIcon(h.icon);
            return (
              <div key={h.id} className="relative flex flex-col justify-end overflow-hidden border-2 border-panel-hi bg-panel/70 p-3.5">
                <Icon size={58} strokeWidth={1.2} className="absolute -right-2 -top-2 text-neon/20" />
                <Icon size={18} className="mb-1.5 text-gold" />
                <p className="font-display text-sm font-bold text-ink">{h.title}</p>
                <p className="font-sans text-xs text-mute">{h.subtitle}</p>
              </div>
            );
          })}
        </div>
      );
  }
}

/** Sağ sütun: retro OS Inspector penceresi — canlı önizleme, RPG barları ve "Bölümü Aç" butonu. */
export default function InspectorPanel({ mode, index, total, onOpen, showCat, onPetCat }) {
  return (
    <aside className="pwin relative flex h-full min-h-0 flex-col" aria-live="polite">
      {showCat && (
        <div className="absolute -top-[27px] right-8 z-20">
          <PixelCat onPet={onPetCat} />
        </div>
      )}

      {/* Başlık çubuğu */}
      <div className="pwin-bar">
        <span className="pwin-title">
          <ModePixelIcon id={mode.id} size={16} />
          Inspector // Mod {mode.code}
        </span>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-ice">
            <span className="size-1.5 bg-ice" /> HAZIR
          </span>
          <span className="hidden gap-1 sm:flex" aria-hidden="true">
            <span className="pwin-nub">_</span>
            <span className="pwin-nub">□</span>
          </span>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden p-4 [@media(min-height:820px)]:gap-5 [@media(min-height:820px)]:p-5"
        >
          {/* Çerçeveli canlı önizleme */}
          <div className="relative h-40 w-full shrink-0 overflow-hidden border-2 border-pxshadow bg-deep shadow-[inset_0_2px_10px_#070410] [@media(min-height:820px)]:h-52">
            <Preview mode={mode} />
          </div>

          {/* Başlık */}
          <div>
            <div className="flex items-center gap-2">
              <DynamicIcon name={mode.icon} size={16} className="text-gold" />
              <span className="section-kicker">{mode.tagline}</span>
            </div>
            <h2 className="pixel-heading mt-1 font-display text-2xl font-bold leading-tight text-ink [@media(min-height:820px)]:text-[28px]">
              {mode.title}
            </h2>
            <p className="mt-1 max-w-prose font-sans text-sm leading-relaxed text-mute [@media(min-height:820px)]:text-[15px]">
              {mode.summary}
            </p>
          </div>

          {/* RPG istatistikleri + öne çıkanlar */}
          <div className="grid gap-4 sm:grid-cols-[1.35fr_1fr] [@media(min-height:820px)]:gap-5">
            <div className="space-y-2.5 [@media(min-height:820px)]:space-y-3">
              {mode.stats.map((s, i) => (
                <SkillBar
                  key={s.label}
                  name={s.label}
                  level={s.value}
                  delay={0.04 * i}
                  tone={STAT_TONES[i % STAT_TONES.length]}
                  compact
                />
              ))}
            </div>
            <ul className="space-y-2 border-t-2 border-panel-hi/60 pt-3 sm:border-l-2 sm:border-t-0 sm:pl-4 sm:pt-0">
              {mode.highlights.map((h) => (
                <li key={h} className="flex gap-2 font-sans text-[13px] leading-snug text-ink/90">
                  <span className="mt-1 font-retro text-base leading-none text-gold">▸</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Aksiyon */}
      <div className="border-t-2 border-pxshadow bg-deep/70 p-3 [@media(min-height:820px)]:p-4">
        <button
          id="inspector-open-section"
          type="button"
          onClick={() => onOpen(index)}
          className="pixel-btn-primary w-full justify-between px-4 py-2.5 [@media(min-height:820px)]:py-3"
        >
          <span>▶ Bölümü Aç — Enter</span>
          <span className="font-retro text-xl font-normal leading-none text-white/90">
            {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
          </span>
        </button>
      </div>
    </aside>
  );
}
