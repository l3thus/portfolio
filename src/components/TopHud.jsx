import { Volume2, VolumeX, Download, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { playSound } from '../utils/soundEffects';

const PATH_SUFFIX = {
  software: 'YAZILIM',
  photography: 'FOTOGRAF',
  gamejam: 'GAME_JAM',
  lounge: 'LOUNGE',
};

/** Üst terminal başlığı + oyuncu adı + canlı ONLINE rozeti + hızlı aksiyon butonları. */
export default function TopHud({ activeModeId, soundOn, onToggleSound, onContact }) {
  const path = activeModeId ? `C:\\BURAK\\${PATH_SUFFIX[activeModeId] || activeModeId.toUpperCase()}` : profile.dosPath;

  return (
    <header className="relative z-20 shrink-0 px-3 pt-2.5 sm:px-5 sm:pt-3 [@media(min-height:820px)]:pt-4">
      <div className="mx-auto flex max-w-[1340px] items-start justify-between gap-2 sm:items-end sm:gap-4">
        {/* Sol: DOS yolu + isim + okul */}
        <div className="min-w-0 flex-1">
          <p className="truncate font-retro text-base leading-none tracking-wider text-ice sm:text-xl">
            {path}&gt;<span className="inline-block animate-blink-cursor text-magenta">_</span>
          </p>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h1 className="pixel-heading whitespace-nowrap font-display text-[21px] font-bold leading-none text-ink sm:text-[34px] [@media(min-height:820px)]:text-[40px]">
              {profile.name}
              <span className="text-coral">.</span>
            </h1>
            <span
              className="inline-flex shrink-0 items-center gap-1 border border-coral/50 bg-void/80 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] text-ink sm:gap-1.5 sm:text-[10px]"
              title={profile.availability}
            >
              <span className="size-1.5 animate-pulse-dot bg-coral" />
              {profile.status}
            </span>
          </div>
          <p className="mt-1 truncate font-sans text-xs font-medium text-mute sm:text-sm">
            {profile.headline}
          </p>
        </div>

        {/* Sağ: son kayıt + aksiyon butonları */}
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <p className="hidden font-mono text-[10px] tracking-[0.14em] text-mute sm:block">
            SON KAYIT: <span className="text-gold">{profile.lastSave}</span>
          </p>
          <nav className="flex items-center gap-1.5 sm:gap-2" aria-label="Hızlı işlemler">
            <button
              id="hud-sound-toggle"
              type="button"
              onClick={onToggleSound}
              className="hud-btn max-sm:px-2"
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Sesi kapat' : 'Sesi aç'}
            >
              {soundOn ? <Volume2 size={14} className="text-ice" /> : <VolumeX size={14} className="text-mute" />}
              <span className="hidden md:inline">
                Ses: <span className={soundOn ? 'text-ice' : 'text-mute'}>{soundOn ? 'Açık' : 'Kapalı'}</span>
              </span>
            </button>
            <a
              id="hud-cv-download"
              href={profile.cvUrl}
              download
              className="hud-btn max-sm:px-2"
              onClick={() => playSound('click')}
              aria-label="CV indir (PDF)"
            >
              <Download size={14} />
              <span className="hidden sm:inline">CV İndir</span>
            </a>
            <button
              id="hud-contact"
              type="button"
              onClick={onContact}
              className="hud-btn border-pxshadow bg-neon text-white hover:bg-magenta hover:text-void max-sm:px-2"
              aria-label="İletişim"
            >
              <Mail size={14} />
              <span className="hidden sm:inline">İletişim</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
