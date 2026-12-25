import { AnimatePresence, motion } from 'framer-motion';
import SkillBar from './SkillBar';
import SmartImage from './SmartImage';
import { icons } from '../utils/icons';
import { photography, games, projects, skills, lounge } from '../data/portfolioData';

const { ArrowRight, Star } = icons;
const featuredGame = games[0];

/* Her bölüm için gerçek içerikten sade önizleme */
function Preview({ mode }) {
  switch (mode.id) {
    case 'software':
      if (projects.length === 0) {
        return (
          <div className="border border-border/80 bg-deep/80 px-4 py-3.5">
            <p className="font-display text-sm text-ink">Projeler yakında</p>
            <p className="mt-1 font-sans text-xs leading-relaxed text-mute">
              Şu an yeni yazılım çalışmaları üzerinde ilerliyorum. Mevcut dil seviyelerim aşağıda.
            </p>
          </div>
        );
      }
      return (
        <ul className="divide-y divide-border/60 border border-border/80 bg-deep/80">
          {projects.slice(0, 3).map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 px-3.5 py-2">
              <div className="min-w-0">
                <p className="truncate font-display text-[13px] text-ink">{p.title}</p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-mute">
                  {p.tags.slice(0, 3).join(' · ')}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[11px] tabular-nums text-ice">{p.year}</span>
            </li>
          ))}
        </ul>
      );
    case 'photography':
      return (
        <div className="grid grid-cols-3 gap-2">
          {photography.photos.slice(0, 3).map((p, i) => (
            <SmartImage
              key={p.src + i}
              src={p.src}
              alt={p.title}
              className="aspect-[4/3] border border-border/80"
            />
          ))}
        </div>
      );
    case 'gamejam':
      return (
        <div className="relative aspect-[16/7] overflow-hidden border border-border/80 bg-deep">
          <SmartImage src={featuredGame.cover} alt={featuredGame.title} className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/25 to-transparent" />
          <div className="absolute inset-x-3.5 bottom-2.5 flex items-end justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <p className="truncate font-display text-sm font-bold text-ink">{featuredGame.title}</p>
              {featuredGame.badge && (
                <span className="inline-flex shrink-0 items-center gap-1 border border-gold/60 bg-deep/90 px-1.5 py-0.5 font-mono text-[11px] leading-none text-gold">
                  <Star size={10} />
                  <span>{featuredGame.badge}</span>
                </span>
              )}
            </div>
            <span className="shrink-0 font-mono text-[11px] text-gold">
              {featuredGame.engine} · {featuredGame.duration}
            </span>
          </div>
        </div>
      );
    case 'lounge':
    default:
      return (
        <div className="divide-y divide-border/60 border border-border/80 bg-deep/80">
          {lounge.education.slice(0, 2).map((e) => (
            <div key={e.school} className="flex items-baseline justify-between gap-3 px-3.5 py-2">
              <div className="min-w-0">
                <p className="truncate font-display text-[13px] text-ink">{e.school}</p>
                <p className="mt-0.5 truncate font-sans text-xs text-mute">{e.department}</p>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-mute">{e.period}</span>
            </div>
          ))}
          <div className="px-3.5 py-2">
            <p className="font-display text-[13px] text-ink">Cardistry &amp; CS Espor</p>
            <p className="mt-0.5 font-sans text-xs text-mute">
              forzaEF · forzAurora · futWIN
            </p>
          </div>
        </div>
      );
  }
}

/* Gerçek verilere dayalı kompakt alt özet */
function Details({ mode }) {
  switch (mode.id) {
    case 'software':
      return (
        <div className="space-y-2.5">
          {skills.software.slice(0, 3).map((s) => (
            <SkillBar key={s.name} name={s.name} level={s.level} label={s.label} tone="ice" compact />
          ))}
        </div>
      );
    case 'photography':
      return (
        <div className="space-y-2.5">
          {skills.creative.map((s) => (
            <SkillBar key={s.name} name={s.name} level={s.level} label={s.label} tone="rose" compact />
          ))}
        </div>
      );
    case 'gamejam':
      return (
        <dl className="grid grid-cols-3 gap-4 border-t border-border/70 pt-3">
          <div>
            <dt className="label-muted">Motor</dt>
            <dd className="mt-1 font-display text-sm text-gold">{featuredGame.engine}</dd>
          </div>
          <div>
            <dt className="label-muted">Süre</dt>
            <dd className="mt-1 font-display text-sm text-ink">{featuredGame.duration}</dd>
          </div>
          <div>
            <dt className="label-muted">Rolüm</dt>
            <dd className="mt-1 truncate font-display text-sm text-ink">{featuredGame.role}</dd>
          </div>
        </dl>
      );
    case 'lounge':
    default:
      return (
        <dl className="grid gap-x-5 gap-y-2 border-t border-border/70 pt-3 sm:grid-cols-2">
          {lounge.equipped.map((e) => (
            <div key={e.slot} className="min-w-0">
              <dt className="label-muted">{e.slot}</dt>
              <dd className="mt-0.5 truncate font-sans text-[13px] text-ink/90">{e.item}</dd>
            </div>
          ))}
        </dl>
      );
  }
}

/** Sağ sütun: retro konsol önizleme paneli (1280×720'de sıfır kırpılma). */
export default function InspectorPanel({ mode, index, onOpen }) {
  return (
    <aside
      id="inspector-panel"
      className="console-panel flex max-h-full min-h-0 flex-col overflow-hidden"
      aria-live="polite"
    >
      <div className="console-bar">
        <span className="truncate text-ink/85">SLOT {mode.code} // ÖNİZLEME</span>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-mint">
          <span className="size-1.5 animate-led-pulse bg-mint" aria-hidden="true" />
          HAZIR
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-4 xl:p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto overflow-x-hidden"
          >
            <Preview mode={mode} />

            <div>
              <h2 className="font-display text-xl font-bold text-ink xl:text-2xl">{mode.title}</h2>
              <p className="mt-1.5 max-w-[56ch] font-sans text-[13px] leading-relaxed text-mute sm:text-sm">
                {mode.summary}
              </p>
            </div>

            <Details mode={mode} />
          </motion.div>
        </AnimatePresence>

        <div className="mt-3.5 flex items-center justify-between gap-4 border-t border-border/70 pt-3.5">
          <span className="hidden items-center gap-2 font-mono text-[11px] text-mute sm:inline-flex">
            <kbd className="kbd">Enter</kbd> ile aç
          </span>
          <button
            id="inspector-open-section"
            type="button"
            onClick={() => onOpen(index)}
            className="btn-accent ml-auto px-4 py-1.5 text-xs sm:text-sm"
          >
            <span aria-hidden="true" className="text-[11px]">▶</span>
            <span>Bölümü Aç</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
