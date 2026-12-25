import ActionLink from './ActionLink';
import SkillBar from './SkillBar';
import SmartImage from './SmartImage';
import { projects, skills } from '../data/portfolioData';
import { icons } from '../utils/icons';

const { ExternalLink, Folder, Github, Terminal } = icons;

/** 02 // Yazılım & Projeler */
export default function SoftwareView() {
  return (
    <div className="space-y-12">
      {/* Yazılım dilleri */}
      <section aria-labelledby="sw-skills">
        <h3 id="sw-skills" className="flex items-center gap-2 font-display text-base font-bold text-ink">
          <Terminal size={16} className="text-ice" />
          <span>Yazılım Dilleri</span>
        </h3>
        <div className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.software.map((s) => (
            <SkillBar key={s.name} name={s.name} level={s.level} label={s.label} tone="ice" />
          ))}
        </div>
        {skills.badges.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="label-muted mr-1">Araçlar:</span>
            {skills.badges.map((b) => (
              <span key={b} className="tag">
                {b}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Projeler */}
      <section aria-labelledby="sw-projects" className="border-t border-border/70 pt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h3 id="sw-projects" className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <Folder size={16} className="text-ice" />
            <span>Projeler</span>
          </h3>
          <span className="font-mono text-xs text-mute">{projects.length} proje</span>
        </div>

        {projects.length > 0 ? (
          <ul className="mt-6 divide-y divide-border/70 border-y border-border/70">
            {projects.map((p) => (
              <li key={p.id} className="grid gap-5 py-6 md:grid-cols-[200px_1fr]">
                {p.image ? (
                  <SmartImage src={p.image} alt={p.title} className="aspect-[16/10] border border-border/70" />
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center border border-border/70 bg-deep/70 text-mute/60">
                    <Folder size={24} />
                  </div>
                )}

                <div className="flex min-w-0 flex-col">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="font-display text-lg font-bold text-ink">{p.title}</h4>
                    <span className="font-mono text-[11px] text-mute">
                      {p.status} · {p.year}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[65ch] font-sans text-sm leading-relaxed text-mute">
                    {p.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <ActionLink href={p.github} icon={Github} size="sm">
                      GitHub
                    </ActionLink>
                    <ActionLink href={p.demo} icon={ExternalLink} size="sm" primary>
                      Canlı Demo
                    </ActionLink>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 flex items-center gap-3.5 border-2 border-border bg-deep/70 px-5 py-6">
            <Folder size={20} className="shrink-0 text-ice" />
            <div>
              <p className="font-display text-sm font-bold text-ink">Projeler yakında eklenecek</p>
              <p className="mt-0.5 font-sans text-xs text-mute">
                Yeni yazılım projelerim tamamlandıkça burada listelenecek.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
