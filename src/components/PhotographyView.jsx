import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, MapPin } from 'lucide-react';
import SkillBar from './SkillBar';
import SmartImage from './SmartImage';
import { photography, skills } from '../data/portfolioData';
import { playSound } from '../utils/soundEffects';

const ALL = 'Tümü';

/** 02 // FOTOĞRAFÇILIK — Retro Inventory galerisi */
export default function PhotographyView({ onOpenLightbox }) {
  const [filter, setFilter] = useState(ALL);
  const categories = [ALL, ...photography.categories];

  const filtered = useMemo(
    () => (filter === ALL ? photography.photos : photography.photos.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div className="space-y-8">
      {/* Giriş + araçlar */}
      <section className="grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <div className="border-2 border-panel-hi bg-deep/75 p-5 shadow-[3px_3px_0_#070410]">
          <p className="section-kicker">INVENTORY // ÇEKİM NOTLARI</p>
          <h3 className="pixel-heading mt-1 font-display text-2xl font-bold text-ink">Kadrajdaki Hikayeler</h3>
          <p className="mt-2.5 max-w-prose font-sans text-[15px] leading-relaxed text-ink/85">{photography.intro}</p>
        </div>

        <div className="pwin">
          <div className="pwin-bar py-1">
            <span className="pwin-title text-[12px]">
              <span className="inline-block size-2 bg-ice" aria-hidden="true" />
              Düzenleme Araçları
            </span>
            <span className="font-mono text-[10px] text-gold">EQUIPPED</span>
          </div>
          <div className="space-y-3.5 p-4">
            {skills.creative.map((s, i) => (
              <SkillBar key={s.name} {...s} delay={0.06 * i} tone={i === 0 ? 'ice' : 'magenta'} />
            ))}
          </div>
        </div>
      </section>

      {/* Filtreler & Inventory grid */}
      <section aria-labelledby="photo-gallery">
        <h3 id="photo-gallery" className="sr-only">
          Fotoğraf galerisi
        </h3>
        <div className="mb-4 flex flex-wrap items-center gap-1.5 border-b-2 border-panel-hi pb-2.5" role="tablist" aria-label="Kategori filtresi">
          {categories.map((c) => {
            const active = filter === c;
            const count = c === ALL ? photography.photos.length : photography.photos.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                id={`photo-filter-${c}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(c);
                  playSound('click');
                }}
                className={`border-2 px-3 py-1.5 font-display text-xs font-semibold transition-colors ${
                  active
                    ? 'border-pxshadow bg-ice text-void shadow-[2px_2px_0_#070410]'
                    : 'border-panel-hi bg-deep text-ink/85 hover:border-neon hover:text-ice'
                }`}
              >
                {c} <span className={`font-mono text-[10px] ${active ? 'text-void/75' : 'text-gold'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Envanter slotları */}
        <motion.div layout className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((photo, i) => (
              <motion.button
                layout
                key={photo.src + photo.title}
                type="button"
                onClick={() => onOpenLightbox(filtered, i)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col border-2 border-panel-hi bg-deep p-1.5 text-left shadow-[3px_3px_0_#070410] transition-colors hover:border-ice"
                aria-label={`${photo.title} fotoğrafını büyüt`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-pxshadow bg-void">
                  <SmartImage
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-1.5 top-1.5 grid size-7 place-items-center border border-pxshadow bg-panel/90 text-ice opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 size={13} />
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 px-1 pb-1 pt-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] font-semibold tracking-wider text-ice">
                      {photo.category.toUpperCase()}
                    </span>
                    <span className="font-retro text-xs text-mute">#{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="truncate font-display text-sm font-bold text-ink">{photo.title}</p>
                  {photo.location && (
                    <p className="flex items-center gap-1 truncate font-sans text-[11px] text-mute">
                      <MapPin size={10} /> {photo.location}
                    </p>
                  )}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        {filtered.length === 0 && <p className="py-10 text-center font-sans text-sm text-mute">Bu kategoride henüz fotoğraf yok.</p>}
      </section>
    </div>
  );
}
