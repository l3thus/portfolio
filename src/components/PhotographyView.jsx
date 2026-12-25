import { useMemo, useState } from 'react';
import SkillBar from './SkillBar';
import SmartImage from './SmartImage';
import MiniCamera from './MiniCamera';
import { icons } from '../utils/icons';
import { photography, skills } from '../data/portfolioData';
import { playSound } from '../utils/soundEffects';

const { Expand, MapPin, Camera, Instagram, ExternalLink } = icons;
const ALL = 'Tümü';

/** 03 // Fotoğrafçılık */
export default function PhotographyView({ onOpenLightbox, onUnlockEgg }) {
  const [filter, setFilter] = useState(ALL);
  const categories = [ALL, ...photography.categories];

  const filtered = useMemo(
    () => (filter === ALL ? photography.photos : photography.photos.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div className="space-y-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <Camera size={17} className="text-rose" />
                <span>Fotoğrafçılık</span>
              </h3>
              {photography.instagramUrl && (
                <a
                  href={photography.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-border bg-deep px-2.5 py-1 font-mono text-xs text-white underline-offset-4 transition-colors hover:border-white/60 hover:text-white hover:underline"
                >
                  <Instagram size={13} className="text-white" />
                  <span>{photography.instagramHandle}</span>
                  <ExternalLink size={11} className="text-white/75" />
                </a>
              )}
            </div>
            <p className="max-w-[60ch] font-sans text-[15px] leading-relaxed text-ink/85">
              {photography.intro}
            </p>
          </div>

          <div className="space-y-3.5 border-t border-border/70 pt-5">
            <h4 className="label-muted">Düzenleme araçları</h4>
            {skills.creative.map((s) => (
              <SkillBar key={s.name} name={s.name} level={s.level} label={s.label} tone="rose" compact />
            ))}
          </div>
        </div>

        <MiniCamera
          onOpenLightbox={onOpenLightbox}
          onPhotoTaken={() => onUnlockEgg?.('camera', 'İlk şipşak poz çekildi!')}
        />
      </section>

      <section aria-labelledby="photo-gallery">
        <h3 id="photo-gallery" className="sr-only">
          Fotoğraf galerisi
        </h3>
        <div
          className="mb-6 flex flex-wrap items-center gap-1 border-b border-border/70 pb-3"
          role="tablist"
          aria-label="Kategori filtresi"
        >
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
                className={`border px-3 py-1.5 font-display text-xs transition-colors ${
                  active
                    ? 'border-neon bg-neon text-white'
                    : 'border-transparent text-mute hover:border-border hover:text-ink'
                }`}
              >
                {c} <span className="ml-1 font-mono text-[11px] opacity-80">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((photo, i) => (
            <button
              key={photo.src + photo.title}
              type="button"
              onClick={() => onOpenLightbox(filtered, i)}
              className="group text-left outline-none"
              aria-label={`${photo.title} fotoğrafını büyüt`}
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-border/70 bg-deep transition-colors group-hover:border-neon-ink/70">
                <SmartImage
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute right-2 top-2 grid size-7 place-items-center bg-void/75 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand size={14} />
                </span>
              </div>
              <div className="mt-2 space-y-0.5">
                <p className="truncate font-display text-sm text-ink">{photo.title}</p>
                <p className="flex items-center gap-1.5 truncate font-sans text-xs text-mute">
                  <span>{photo.category}</span>
                  {photo.location && (
                    <>
                      <span>·</span>
                      <MapPin size={11} />
                      <span className="truncate">{photo.location}</span>
                    </>
                  )}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-10 text-center font-sans text-sm text-mute">Bu kategoride henüz fotoğraf yok.</p>
        )}

        {photography.instagramUrl && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-2 border-border bg-deep/75 px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center border border-border bg-panel text-white">
                <Instagram size={15} />
              </span>
              <p className="font-sans text-xs leading-relaxed text-ink/85 sm:text-sm">
                Tüm gerçek fotoğraflarım Instagram hesabımda —{' '}
                <span className="font-mono text-white">{photography.instagramHandle}</span>
              </p>
            </div>
            <a
              href={photography.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-quiet shrink-0 gap-1.5 text-white hover:text-white"
            >
              <Instagram size={14} className="text-white" />
              <span>{photography.instagramHandle}</span>
              <ExternalLink size={12} className="text-white/75" />
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
