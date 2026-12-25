import SmartImage from './SmartImage';
import { icons, getIcon } from '../utils/icons';
import { games } from '../data/portfolioData';

const Github = getIcon('Github');
const { Play, Download, Expand, Trophy, Star } = icons;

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

/** 04 // Oyunlarım — Game jam ve kişisel oyunların vitrini */
export default function GameJamView({ onOpenLightbox }) {
  return (
    <div className="space-y-12">
      {games.map((g, idx) => {
        const info = [
          { label: 'Etkinlik', value: g.jamName },
          { label: 'Tema', value: g.theme },
          { label: 'Tarih', value: g.date },
          { label: 'Süre', value: g.duration },
          { label: 'Tür', value: g.genre },
          { label: 'Rolüm', value: g.role },
          { label: 'Ekip', value: g.team },
          { label: 'Motor', value: g.engine },
        ].filter((item) => item.value);

        const shots = (g.screenshots || []).map((s) => ({
          ...s,
          title: s.caption,
          location: g.title,
        }));

        return (
          <article
            key={g.id || g.title}
            className={`space-y-10 ${idx > 0 ? 'border-t-2 border-border pt-12' : ''}`}
          >
            <section className="relative overflow-hidden border-2 border-border bg-deep shadow-[0_4px_0_rgb(5_3_12/0.8)]">
              <SmartImage
                src={g.cover}
                alt={`${g.title} kapak görseli`}
                className="aspect-[16/9] sm:aspect-[21/9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/45 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-bold text-ink sm:text-4xl">
                    {g.title}
                  </h3>
                  {g.badge && (
                    <span className="inline-flex items-center gap-1 border border-gold/60 bg-deep/90 px-2 py-0.5 font-mono text-[11px] text-gold">
                      <Star size={11} />
                      <span>{g.badge}</span>
                    </span>
                  )}
                </div>
                <p className="mt-1.5 max-w-[60ch] font-sans text-sm text-ink/85 sm:text-base">
                  {g.tagline}
                </p>
              </div>
            </section>

            <div className="flex flex-wrap gap-2.5">
              <ActionLink href={g.playUrl} icon={Play} primary>
                Oyna
              </ActionLink>
              <ActionLink href={g.downloadUrl} icon={Download}>
                İndir
              </ActionLink>
              <ActionLink href={g.sourceUrl} icon={Github}>
                GitHub
              </ActionLink>
            </div>

            <div className="grid gap-10 border-t border-border/70 pt-8 lg:grid-cols-[1.45fr_1fr]">
              <section>
                <h4 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <Trophy size={16} className="text-gold" />
                  <span>Geliştirme Hikayesi</span>
                </h4>
                <div className="mt-4 space-y-4">
                  {g.story.map((para, i) => (
                    <p key={i} className="max-w-[65ch] font-sans text-[15px] leading-relaxed text-mute">
                      {para}
                    </p>
                  ))}
                </div>

                {g.features?.length > 0 && (
                  <>
                    <h5 className="label-muted mb-3 mt-8">Öne çıkan özellikler</h5>
                    <ul className="space-y-1.5 font-sans text-sm text-ink/85">
                      {g.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5">
                          <Star size={12} className="text-gold" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>

              <aside className="h-fit lg:border-l lg:border-border/70 lg:pl-8">
                <h4 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <Star size={16} className="text-gold" />
                  <span>Oyun Bilgileri</span>
                </h4>
                <dl className="mt-4 divide-y divide-border/60 border-y border-border/60">
                  {info.map(({ label, value }) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="font-sans text-xs text-mute">{label}</dt>
                      <dd className="text-right font-display text-sm text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
                {g.tools?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {g.tools.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </aside>
            </div>

            {shots.length > 0 && (
              <section className="border-t border-border/70 pt-8">
                <h4 className="font-display text-base font-bold text-ink">Ekran Görüntüleri</h4>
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
          </article>
        );
      })}

      {games.length === 1 && (
        <p className="border-t border-border/70 pt-6 font-sans text-xs text-mute">
          Yeni oyunlar geliştirdikçe burada listelenecek.
        </p>
      )}
    </div>
  );
}
