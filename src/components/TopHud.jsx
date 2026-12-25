import { useEffect, useRef, useState } from 'react';
import { icons } from '../utils/icons';
import { profile } from '../data/portfolioData';
import { playSound } from '../utils/soundEffects';

const { Volume2, VolumeX, Download, Mail, Monitor, Music } = icons;

const SECRET_BADGES = ['GG WP!', 'DEV MODE', '16-BIT'];

/** Üst retro konsol HUD çubuğu: isim, yaş, ONLINE LED, gizli rozet ve hızlı butonlar. */
export default function TopHud({
  soundOn,
  onToggleSound,
  musicOn,
  onToggleMusic,
  crtOn,
  onToggleCrt,
  onContact,
}) {
  const [secretBadge, setSecretBadge] = useState('');
  const clicksRef = useRef(0);
  const badgeIdxRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleNameClick = () => {
    clicksRef.current += 1;
    if (clicksRef.current >= 5) {
      clicksRef.current = 0;
      const badge = SECRET_BADGES[badgeIdxRef.current % SECRET_BADGES.length];
      badgeIdxRef.current += 1;
      setSecretBadge(badge);
      playSound('unlock');
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setSecretBadge(''), 3000);
    }
  };

  return (
    <header className="relative z-20 shrink-0 px-4 pt-3.5 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 border-b-2 border-border/80 pb-3 sm:pb-3.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h1 className="whitespace-nowrap font-display text-[20px] font-bold leading-none text-ink sm:text-[26px]">
              <button
                id="hud-name-egg"
                type="button"
                onClick={handleNameClick}
                className="cursor-pointer bg-transparent p-0 text-left font-display font-bold text-inherit outline-none"
              >
                {profile.name}
              </button>
            </h1>
            {profile.age && (
              <span className="shrink-0 font-mono text-xs text-mute sm:text-sm">
                ({profile.age})
              </span>
            )}
            <span
              className="inline-flex shrink-0 items-center gap-1.5 border border-border bg-deep/90 px-1.5 py-0.5 font-mono text-[11px] leading-none text-mint"
              title={profile.availability}
            >
              <span className="size-1.5 animate-led-pulse bg-mint" aria-hidden="true" />
              {profile.status}
            </span>
            {secretBadge && (
              <span
                id="hud-secret-badge"
                className="inline-flex shrink-0 items-center border border-gold/70 bg-deep px-1.5 py-0.5 font-mono text-[11px] leading-none text-gold"
              >
                {secretBadge}
              </span>
            )}
          </div>
          <p className="mt-1.5 truncate font-sans text-xs text-mute sm:text-sm">
            {profile.headline}
          </p>
        </div>

        <nav className="flex shrink-0 items-center gap-1.5 sm:gap-2" aria-label="Hızlı işlemler">
          <button
            id="hud-music-toggle"
            type="button"
            onClick={onToggleMusic}
            className="btn-quiet hidden sm:inline-flex"
            aria-pressed={musicOn}
            aria-label={musicOn ? 'Müziği durdur' : 'Piksel müziği aç'}
          >
            <Music size={15} className={musicOn ? 'animate-pixel-hop text-gold' : 'text-mute'} />
            <span className="hidden md:inline">Müzik</span>
            {musicOn && (
              <span className="size-1.5 animate-led-pulse bg-gold" aria-hidden="true" />
            )}
          </button>
          <button
            id="hud-crt-toggle"
            type="button"
            onClick={onToggleCrt}
            className="btn-quiet hidden sm:inline-flex"
            aria-pressed={crtOn}
            aria-label={crtOn ? 'CRT filtresini kapat' : 'CRT filtresini aç'}
          >
            <Monitor size={15} className={crtOn ? 'text-ice' : 'text-mute'} />
            <span>CRT</span>
          </button>
          <button
            id="hud-sound-toggle"
            type="button"
            onClick={onToggleSound}
            className="btn-quiet max-sm:px-2"
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Sesi kapat' : 'Sesi aç'}
          >
            {soundOn ? <Volume2 size={15} className="text-ice" /> : <VolumeX size={15} className="text-mute" />}
            <span className="hidden md:inline">{soundOn ? 'Ses açık' : 'Ses'}</span>
          </button>
          <a
            id="hud-cv-download"
            href={profile.cvUrl}
            download
            className="btn-quiet max-sm:px-2"
            onClick={() => playSound('click')}
            aria-label="CV indir (PDF)"
          >
            <Download size={15} />
            <span className="hidden sm:inline">CV</span>
          </a>
          <button
            id="hud-contact"
            type="button"
            onClick={onContact}
            className="btn-accent px-3 py-1.5 text-xs max-sm:px-2"
            aria-label="İletişim"
          >
            <Mail size={15} />
            <span className="hidden sm:inline">İletişim</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
