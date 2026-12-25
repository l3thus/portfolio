import DynamicIcon from './DynamicIcon';
import { icons } from '../utils/icons';
import { lounge, profile, socials } from '../data/portfolioData';

const { GraduationCap, MapPin, Star, ExternalLink } = icons;

function initials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

const HOBBY_ACCENT = {
  cardistry: 'text-rose border-rose/45',
  'cs-esports': 'text-ice border-ice/45',
};

/** 04 // Lounge — Profil, eğitim ve hobiler */
export default function LoungeView({ eggsFound = 0, eggsTotal = 3 }) {
  const links = socials.filter((s) => s.url);

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      {/* Profil sütunu */}
      <aside className="space-y-6">
        <div className="flex flex-col items-start gap-4">
          <div className="grid size-20 place-items-center overflow-hidden border-2 border-border bg-deep font-display text-xl font-bold text-ink shadow-[0_3px_0_rgb(5_3_12/0.8)]">
            {profile.avatar ? (
              <img src={profile.avatar} alt={profile.name} className="h-full w-full object-cover" />
            ) : (
              initials(profile.name)
            )}
          </div>
          <div>
            <p className="font-display text-lg font-bold text-ink">{profile.name}</p>
            <p className="mt-0.5 font-sans text-sm text-mute">{profile.role}</p>
            <p className="mt-1.5 flex items-center gap-1.5 font-sans text-xs text-mute">
              <MapPin size={13} className="text-mint" /> {profile.location}
            </p>
          </div>
        </div>

        <dl className="divide-y divide-border/60 border-y border-border/60">
          {lounge.quickFacts.map((f) => (
            <div key={f.label} className="py-2.5">
              <dt className="label-muted">{f.label}</dt>
              <dd className="mt-0.5 font-sans text-sm text-ink/90">{f.value}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between py-2.5">
            <dt className="label-muted flex items-center gap-1.5">
              <Star size={12} className="text-gold" />
              Gizli Başarımlar
            </dt>
            <dd className="font-mono text-xs tabular-nums text-gold">
              {eggsFound}/{eggsTotal}
            </dd>
          </div>
        </dl>

        {links.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="label-muted">Bağlantılar</h4>
            <div className="flex flex-col gap-1.5">
              {links.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${s.label} (${s.handle})`}
                  title={s.label}
                  className="btn-quiet w-full justify-between px-2.5 py-2 text-white hover:text-white"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <DynamicIcon name={s.icon} size={14} className="text-white" />
                    <span className="font-sans text-xs font-semibold text-white">{s.label}</span>
                  </span>
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate font-mono text-[11px] text-white/80">{s.handle}</span>
                    <ExternalLink size={11} className="shrink-0 text-white/60" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* İçerik sütunu */}
      <div className="space-y-10 lg:border-l lg:border-border/70 lg:pl-10">
        <section>
          <h3 className="font-display text-base font-bold text-ink">Hakkımda</h3>
          <p className="mt-3 max-w-[65ch] font-sans text-[15px] leading-relaxed text-mute">
            {lounge.about}
          </p>
        </section>

        <section className="border-t border-border/70 pt-8">
          <h3 className="font-display text-base font-bold text-ink">Eğitim</h3>
          <div className="mt-4 space-y-4">
            {lounge.education.map((e) => (
              <div key={e.school + e.department} className="flex items-start gap-3.5">
                <GraduationCap size={18} className="mt-0.5 text-mint" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="font-display text-base font-bold text-ink">{e.school}</p>
                    <p className="font-mono text-xs text-mute">{e.period}</p>
                  </div>
                  <p className="mt-0.5 font-sans text-sm text-ink/85">{e.department}</p>
                  {e.note && <p className="mt-1.5 font-sans text-sm text-mute">{e.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border/70 pt-8">
          <h3 className="font-display text-base font-bold text-ink">Hobiler</h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {lounge.hobbies.map((h) => (
              <article
                key={h.id}
                className="space-y-2.5 border-2 border-border bg-deep/70 p-4 shadow-[0_3px_0_rgb(5_3_12/0.75)]"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`grid size-8 place-items-center border bg-panel ${
                      HOBBY_ACCENT[h.id] || 'border-neon-ink/45 text-neon-ink'
                    }`}
                  >
                    <DynamicIcon name={h.icon} size={17} />
                  </span>
                  <h4 className="font-display text-base font-bold text-ink">{h.title}</h4>
                </div>
                <p className="font-sans text-xs text-mute">{h.subtitle}</p>
                <p className="font-sans text-sm leading-relaxed text-ink/80">{h.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {h.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
