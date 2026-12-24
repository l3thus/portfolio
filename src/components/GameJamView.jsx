import { motion } from 'framer-motion';
import { Play, Download, Code2, Trophy, Clock, Users, Wrench, Swords, Sparkles, Maximize2, CalendarDays } from 'lucide-react';
import SmartImage from './SmartImage';
import { gameJam } from '../data/portfolioData';

function ActionButton({ href, icon: Icon, children, primary }) {
  if (!href) {
    return (
      <span
        className="inline-flex cursor-not-allowed items-center gap-2 border-2 border-panel-hi bg-deep/60 px-4 py-2 font-display text-sm font-semibold text-mute/60"
        title="Link yakında eklenecek"
      >
        <Icon size={15} /> {children}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={primary ? 'pixel-btn-primary text-sm' : 'pixel-btn text-sm'}
    >
      <Icon size={15} /> {children}
    </a>
  );
}

/** 03 // İLK GAME JAM OYUNUM — "Featured Quest" vitrini */
export default function GameJamView({ onOpenLightbox }) {
  const g = gameJam;
  const info = [
    { icon: Trophy, label: 'Etkinlik', value: g.jamName },
    { icon: Sparkles, label: 'Tema', value: g.theme },
    { icon: CalendarDays, label: 'Tarih', value: g.date },
    { icon: Clock, label: 'Süre', value: g.duration },
    { icon: Swords, label: 'Rolüm', value: g.role },
    { icon: Users, label: 'Ekip', value: g.team },
    { icon: Wrench, label: 'Motor', value: g.engine },
  ];
  const shots = g.screenshots.map((s) => ({ ...s, title: s.caption, location: g.title }));

  return (
    <div className="space-y-8">
      {/* Kapak */}
      <section className="relative overflow-hidden border-2 border-pxshadow bg-deep shadow-[4px_4px_0_#070410]">
        <SmartImage src={g.cover} alt={`${g.title} kapak görseli`} className="aspect-[16/10] sm:aspect-[21/9]" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />
        <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.3 }}>
            <span className="inline-flex items-center gap-1.5 border-2 border-pxshadow bg-gold px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-void shadow-[2px_2px_0_#070410]">
              <Trophy size={11} /> FEATURED QUEST
            </span>
            <h3 className="pixel-heading mt-2.5 font-display text-3xl font-bold text-ink sm:text-5xl">{g.title}</h3>
            <p className="mt-1.5 max-w-xl font-sans text-sm text-ink/90 sm:text-base">{g.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="tag">{g.genre}</span>
              <span className="tag">{g.engine}</span>
              <span className="tag">{g.duration}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Aksiyonlar */}
      <div className="flex flex-wrap gap-3">
        <ActionButton href={g.playUrl} icon={Play} primary>
          Oyna
        </ActionButton>
        <ActionButton href={g.downloadUrl} icon={Download}>
          İndir
        </ActionButton>
        <ActionButton href={g.sourceUrl} icon={Code2}>
          Kaynak Kod
        </ActionButton>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        {/* Devlog hikayesi */}
        <section className="border-2 border-panel-hi bg-deep/75 p-5 shadow-[3px_3px_0_#070410]">
          <p className="section-kicker">DEVLOG</p>
          <h3 className="pixel-heading mt-1 font-display text-2xl font-bold text-ink">Geliştirme Hikayesi</h3>
          <div className="mt-4 space-y-3.5 border-l-2 border-neon/50 pl-4">
            {g.story.map((para, i) => (
              <div key={i} className="relative">
                <span className="absolute -left-[21px] top-2 size-2 border border-pxshadow bg-gold" />
                <p className="font-sans text-[15px] leading-relaxed text-ink/85">{para}</p>
              </div>
            ))}
          </div>

          <h4 className="hud-label mb-2.5 mt-6 text-gold">Öne Çıkan Mekanikler</h4>
          <ul className="grid gap-2 sm:grid-cols-2">
            {g.features.map((f) => (
              <li key={f} className="flex items-center gap-2 border border-panel-hi bg-panel/80 px-3 py-2 font-sans text-sm text-ink">
                <span className="font-retro text-base leading-none text-ice">▸</span>
                {f}
              </li>
            ))}
          </ul>
        </section>

        {/* Görev bilgileri penceresi */}
        <aside className="pwin h-fit">
          <div className="pwin-bar py-1">
            <span className="pwin-title text-[12px]">
              <span className="inline-block size-2 bg-gold" aria-hidden="true" />
              Görev Bilgileri
            </span>
            <span className="font-mono text-[10px] text-ice">SAVE #01</span>
          </div>
          <dl className="divide-y divide-panel-hi/60">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center justify-between gap-4 px-4 py-2.5">
                <dt className="flex items-center gap-2 font-sans text-[13px] text-mute">
                  <Icon size={13} className="text-gold" /> {label}
                </dt>
                <dd className="text-right font-display text-sm font-semibold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="border-t-2 border-pxshadow bg-deep/60 px-4 py-3">
            <p className="hud-label mb-2">Araçlar</p>
            <div className="flex flex-wrap gap-1.5">
              {g.tools.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Ekran görüntüleri */}
      {shots.length > 0 && (
        <section>
          <p className="section-kicker">SCREENSHOTS</p>
          <h3 className="pixel-heading font-display text-2xl font-bold text-ink">Ekran Görüntüleri</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {shots.map((s, i) => (
              <button
                key={s.src + i}
                type="button"
                onClick={() => onOpenLightbox(shots, i)}
                className="group border-2 border-panel-hi bg-deep p-1.5 text-left shadow-[3px_3px_0_#070410] transition-colors hover:border-ice"
                aria-label={`${s.caption} ekran görüntüsünü büyüt`}
              >
                <div className="relative overflow-hidden border border-pxshadow">
                  <SmartImage src={s.src} alt={s.caption} className="aspect-video" imgClassName="transition-transform duration-300 group-hover:scale-105" />
                  <span className="absolute right-2 top-2 grid size-7 place-items-center border border-pxshadow bg-panel/90 text-ice opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 size={13} />
                  </span>
                </div>
                <p className="px-1 pt-2 font-display text-sm font-semibold text-ink">{s.caption}</p>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
