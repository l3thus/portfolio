import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import SkillBar from './SkillBar';
import SmartImage from './SmartImage';
import { projects, skills } from '../data/portfolioData';
import { getIcon } from '../utils/icons';

const Github = getIcon('Github');

const statusTone = {
  TAMAMLANDI: 'border-ice/50 bg-ice/15 text-ice',
  'GELİŞTİRİLİYOR': 'border-gold/55 bg-gold/15 text-gold',
};

const TONES = ['neon', 'ice', 'gold', 'magenta', 'coral', 'neon'];

function LinkButton({ href, icon: Icon, children, primary }) {
  if (!href) {
    return (
      <span className="inline-flex cursor-not-allowed items-center gap-1.5 border border-panel-hi bg-deep/60 px-3 py-1.5 font-display text-xs font-semibold text-mute/55">
        <Icon size={13} /> {children}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={primary ? 'pixel-btn px-3 py-1.5 text-xs' : 'hud-btn px-3 py-1.5 text-xs'}
    >
      <Icon size={13} /> {children}
    </a>
  );
}

/** 01 // YAZILIM & PROJELER — Loadout + Quest Log panosu */
export default function SoftwareView() {
  return (
    <div className="space-y-8">
      {/* Loadout: Yetenekler */}
      <section aria-labelledby="sw-skills" className="pwin">
        <div className="pwin-bar py-1.5">
          <span className="pwin-title text-[12px]">
            <span className="inline-block size-2 bg-ice" aria-hidden="true" />
            LOADOUT // Teknolojiler & Seviyeler
          </span>
          <span className="font-mono text-[10px] text-gold">{skills.software.length} SKILL</span>
        </div>
        <div className="p-4 sm:p-5">
          <h3 id="sw-skills" className="sr-only">
            Teknolojiler ve Seviyeler
          </h3>
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.software.map((s, i) => (
              <SkillBar key={s.name} {...s} tone={TONES[i % TONES.length]} delay={0.04 * i} />
            ))}
          </div>
          {skills.badges.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t-2 border-panel-hi/60 pt-4">
              <span className="hud-label mr-1">equipped:</span>
              {skills.badges.map((b) => (
                <span key={b} className="tag">
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quest Log: Projeler */}
      <section aria-labelledby="sw-projects">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <div>
            <p className="section-kicker">QUEST LOG</p>
            <h3 id="sw-projects" className="pixel-heading font-display text-2xl font-bold text-ink">
              Projeler <span className="font-retro text-xl font-normal text-gold">[{String(projects.length).padStart(2, '0')}]</span>
            </h3>
          </div>
        </div>

        <div className="quest-board grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i + 0.06, duration: 0.25 }}
              className="group relative flex flex-col border-2 border-panel-hi bg-panel shadow-[3px_3px_0_#070410] transition-colors hover:border-ice"
            >
              {/* Raptiye noktası */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 z-10 size-3 -translate-x-1/2 border border-pxshadow bg-coral shadow-[1px_1px_0_#070410]"
              />

              {p.image ? (
                <SmartImage src={p.image} alt={p.title} className="aspect-[16/9] border-b-2 border-pxshadow" />
              ) : (
                <div className="flex aspect-[16/8] items-center justify-center border-b-2 border-pxshadow bg-void/55">
                  <FolderGit2 size={32} strokeWidth={1.5} className="text-neon/75 transition-transform duration-150 group-hover:scale-110" />
                </div>
              )}

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                      statusTone[p.status] || 'border-panel-hi bg-deep text-mute'
                    }`}
                  >
                    {p.status}
                  </span>
                  <span className="font-retro text-base text-gold">{p.year}</span>
                </div>
                <h4 className="mt-2.5 font-display text-lg font-bold text-ink">{p.title}</h4>
                <p className="mt-1.5 flex-1 font-sans text-sm leading-relaxed text-mute">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-panel-hi/60 pt-3">
                  <LinkButton href={p.github} icon={Github}>
                    GitHub
                  </LinkButton>
                  <LinkButton href={p.demo} icon={ExternalLink} primary>
                    Canlı Demo
                  </LinkButton>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
