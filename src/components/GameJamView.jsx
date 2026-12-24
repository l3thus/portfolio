import SmartImage from './SmartImage';
import { icons } from '../utils/icons';
import { gameJam } from '../data/portfolioData';

const { Play, Download, Code2, Expand, Trophy, Star } = icons;

function ActionLink({ href, icon: Icon, children, primary }) {
  if (!href) {
    return (
      <span
        className="inline-flex cursor-not-allowed items-center gap-2 border border-border/50 px-4 py-2 font-display text-sm text-mute/50"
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
      className={primary ? 'btn-accent' : 'btn-quiet px-4 py-2 text-sm'}
    >
      <Icon size={15} /> {children}
    </a>
  );
}

/** 03 // İlk Game Jam Oyunum */
export default function GameJamView({ onOpenLightbox }) {
  const g = gameJam;
  const info = [
    { label: 'Etkinlik', value: g.jamName },
    { label: 'Tema', value: g.theme },
    { label: 'Tarih', value: g.date },
    { label: 'Süre', value: g.duration },
    { label: 'Rolüm', value: g.role },
    { label: 'Ekip', value: g.team },
    { label: 'Motor', value: g.engine },
  ];
  const shots = g.screenshots.map((s) => ({ ...s, title: s.caption, location: g.title }));

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden border-2 border-border bg-deep shadow-[0_4px_0_rgb(5_3_12/0.8)]">
        <SmartImage src={g.cover} alt={`${g.title} kapak görseli`} className="aspect-[16/9] sm:aspect-[21/9]" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/45 to-transparent" />
        <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
          <h3 className="font-display text-2xl font-bold text-ink sm:text-4xl">{g.title}</h3>
          <p className="mt-1.5 max-w-[60ch] font-sans text-sm text-ink/85 sm:text-base">{g.tagline}</p>
        </div>
      </section>

      <div className="flex flex-wrap gap-2.5">
        <ActionLink href={g.playUrl} icon={Play} primary>
          Oyna
        </ActionLink>
        <ActionLink href={g.downloadUrl} icon={Download}>
          İndir
        </ActionLink>
        <ActionLink href={g.sourceUrl} icon={Code2}>
          Kaynak Kod
        </ActionLink>
      </div>

      <div className="grid gap-10 border-t border-border/70 pt-8 lg:grid-cols-[1.45fr_1fr]">
        <section>
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <Trophy size={16} className="text-gold" />
            <span>Geliştirme Hikayesi</span>
          </h3>
          <div className="mt-4 space-y-4">
            {g.story.map((para, i) => (
              <p key={i} className="max-w-[65ch] font-sans text-[15px] leading-relaxed text-mute">
                {para}
              </p>
            ))}
          </div>

          <h4 className="label-muted mb-3 mt-8">Öne çıkan mekanikler</h4>
          <ul className="space-y-1.5 font-sans text-sm text-ink/85">
            {g.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5">
                <Star size={12} className="text-gold" />
                {f}
              </li>
            ))}
          </ul>
        </section>

        <aside className="h-fit lg:border-l lg:border-border/70 lg:pl-8">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <Star size={16} className="text-gold" />
            <span>Oyun Bilgileri</span>
          </h3>
          <dl className="mt-4 divide-y divide-border/60 border-y border-border/60">
            {info.map(({ label, value }) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="font-sans text-xs text-mute">{label}</dt>
                <dd className="text-right font-display text-sm text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {g.tools.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </aside>
      </div>

      {shots.length > 0 && (
        <section className="border-t border-border/70 pt-8">
          <h3 className="font-display text-base font-bold text-ink">Ekran Görüntüleri</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shots.map((s, i) => (
              <button
                key={s.src + i}
                type="button"
                onClick={() => onOpenLightbox(shots, i)}
                className="group text-left outline-none"
                aria-label={`${s.caption} ekran görüntüsünü büyüt`}
              >
                <div className="relative overflow-hidden border border-border/70 bg-deep transition-colors group-hover:border-neon-ink/70">
                  <SmartImage
                    src={s.src}
                    alt={s.caption}
                    className="aspect-video"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2 top-2 grid size-7 place-items-center bg-void/75 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand size={14} />
                  </span>
                </div>
                <p className="mt-2 font-display text-sm text-ink">{s.caption}</p>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
