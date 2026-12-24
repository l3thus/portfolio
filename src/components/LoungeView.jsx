import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { lounge, profile, socials } from '../data/portfolioData';
import { getIcon } from '../utils/icons';

function initials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

/** 04 // LOUNGE — PLAYER 1 karakter kartı, eğitim ve hobiler */
export default function LoungeView() {
  const links = socials.filter((s) => s.url);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,330px)_1fr]">
      {/* PLAYER 1 karakter kartı */}
      <motion.aside
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
        className="pwin h-fit"
      >
        <div className="pwin-bar py-1">
          <span className="pwin-title text-[12px]">
            <span className="inline-block size-2 bg-magenta" aria-hidden="true" />
            PLAYER 1
          </span>
          <span className="font-mono text-[10px] text-gold">@{profile.gamertag}</span>
        </div>

        <div className="flex flex-col items-center gap-2.5 border-b-2 border-pxshadow bg-deep/60 px-5 pb-5 pt-6 text-center">
          <div className="grid size-24 place-items-center overflow-hidden border-2 border-pxshadow bg-gradient-to-br from-neon to-magenta font-display text-3xl font-bold text-white shadow-[3px_3px_0_#070410]">
            {profile.avatar ? (
              <img src={profile.avatar} alt={profile.name} className="h-full w-full object-cover" />
            ) : (
              initials(profile.name)
            )}
          </div>
          <div>
            <p className="pixel-heading font-display text-xl font-bold text-ink">{profile.name}</p>
            <p className="font-mono text-[11px] font-semibold tracking-wider text-gold">DEV &amp; PHOTOGRAPHER</p>
          </div>
          <p className="flex items-center gap-1 font-sans text-xs text-mute">
            <MapPin size={12} className="text-coral" /> {profile.location}
          </p>
          <p className="border border-panel-hi bg-panel px-2.5 py-1 font-sans text-xs text-ink/85">
            mood: <span className="text-ice">{profile.mood}</span>
          </p>
        </div>

        {/* Equipped */}
        {lounge.equipped?.length > 0 && (
          <div className="border-b-2 border-pxshadow px-4 py-3.5">
            <p className="font-retro text-lg leading-none text-ice">▸ equipped</p>
            <dl className="mt-2.5 space-y-2">
              {lounge.equipped.map((e) => (
                <div key={e.slot} className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] tracking-wider text-mute">{e.slot}</dt>
                  <dd className="text-right font-sans text-[13px] font-medium text-ink">{e.item}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Quick facts */}
        <dl className="divide-y divide-panel-hi/60">
          {lounge.quickFacts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-3 px-4 py-2.5">
              <dt className="hud-label">{f.label}</dt>
              <dd className="text-right font-sans text-[13px] font-medium text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>

        {links.length > 0 && (
          <div className="flex justify-center gap-2 border-t-2 border-pxshadow bg-deep/60 p-3.5">
            {links.map((s) => {
              const Icon = getIcon(s.icon);
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="hud-btn size-9 justify-center p-0"
                >
                  <Icon size={15} />
                </a>
              );
            })}
          </div>
        )}
      </motion.aside>

      <div className="space-y-7">
        {/* Hakkımda — RPG diyalog kutusu */}
        <section className="border-2 border-ice/50 bg-deep/85 p-5 shadow-[3px_3px_0_#070410]">
          <p className="section-kicker">BIO // HAKKIMDA</p>
          <p className="mt-2.5 max-w-prose font-sans text-[15px] leading-relaxed text-ink/90">{lounge.about}</p>
        </section>

        {/* Eğitim */}
        <section>
          <p className="section-kicker">EĞİTİM</p>
          <h3 className="pixel-heading font-display text-2xl font-bold text-ink">Akademik Geçmiş</h3>
          <div className="mt-3 space-y-3">
            {lounge.education.map((e) => (
              <div
                key={e.school + e.department}
                className="flex gap-4 border-2 border-panel-hi bg-deep/75 p-4 shadow-[3px_3px_0_#070410]"
              >
                <div className="grid size-11 shrink-0 place-items-center border-2 border-pxshadow bg-panel-hi text-ice">
                  <GraduationCap size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="font-display text-base font-bold text-ink">{e.school}</p>
                    <p className="font-retro text-base text-gold">{e.period}</p>
                  </div>
                  <p className="mt-0.5 font-sans text-sm font-semibold text-ice/95">{e.department}</p>
                  {e.note && <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-mute">{e.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hobiler */}
        <section>
          <p className="section-kicker">OFF-SCREEN</p>
          <h3 className="pixel-heading font-display text-2xl font-bold text-ink">Hobiler &amp; İlgi Alanları</h3>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {lounge.hobbies.map((h, i) => {
              const Icon = getIcon(h.icon);
              return (
                <motion.article
                  key={h.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.25 }}
                  className="pwin flex flex-col"
                >
                  <div className="pwin-bar py-1">
                    <span className="pwin-title text-[12px]">
                      <Icon size={13} className="text-gold" />
                      {h.title}
                    </span>
                    <span className="font-mono text-[9px] text-ice">HOBİ</span>
                  </div>
                  <div className="relative flex flex-1 flex-col overflow-hidden p-5">
                    <Icon
                      size={110}
                      strokeWidth={0.9}
                      className="pointer-events-none absolute -bottom-3 -right-3 text-neon/10"
                    />
                    <p className="font-mono text-[11px] font-semibold text-gold">{h.subtitle}</p>
                    <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-ink/85">{h.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {h.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
