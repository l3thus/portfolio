import { useEffect, useState } from 'react';
import { Monitor } from 'lucide-react';
import { PixelFloppyIcon } from './PixelIcons';

function getIstanbulTime() {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Europe/Istanbul',
    }).format(new Date());
  } catch {
    return '';
  }
}

/** Alt sabit retro OS görev çubuğu + klavye ipuçları + CRT anahtarı + saat. */
export default function HintBar({ context = 'lobby', activeLabel = 'Lobi', crtOn, onToggleCrt, onHome }) {
  const [clock, setClock] = useState(getIstanbulTime);

  useEffect(() => {
    const id = setInterval(() => setClock(getIstanbulTime()), 30000);
    return () => clearInterval(id);
  }, []);

  const hints =
    context === 'lightbox'
      ? [
          [['←', '→'], 'Gezin'],
          [['ESC'], 'Kapat'],
        ]
      : context === 'section'
        ? [[['ESC'], 'Lobi']]
        : [
            [['↑', '↓'], 'Seç'],
            [['ENTER'], 'Aç'],
            [['ESC'], 'Geri'],
          ];

  return (
    <footer className="relative z-30 shrink-0 border-t-2 border-ice/40 bg-deep/95 px-2 py-1.5 shadow-[0_-4px_18px_rgb(103_232_249/0.12)] sm:px-3">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2">
        {/* Sol: Start + Aktif pencere sekmesi */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <button
            id="taskbar-start"
            type="button"
            onClick={onHome}
            className="hud-btn shrink-0 bg-panel-hi px-2 py-1 font-display text-[11px] font-bold tracking-wider text-ink sm:px-2.5"
          >
            <PixelFloppyIcon size={15} />
            <span>BURAK.EXE</span>
          </button>
          <span className="truncate border border-ice/50 bg-panel px-2.5 py-1 font-display text-[11px] font-semibold text-ice sm:text-xs">
            {activeLabel}
          </span>
        </div>

        {/* Orta: klavye ipuçları */}
        <div className="hidden items-center gap-4 md:flex" aria-label="Klavye kısayolları">
          {hints.map(([keys, label]) => (
            <span key={label} className="flex items-center gap-1.5">
              <span className="flex gap-1">
                {keys.map((k) => (
                  <kbd key={k} className="kbd">
                    {k}
                  </kbd>
                ))}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-mute">{label}</span>
            </span>
          ))}
        </div>

        {/* Sağ: CRT anahtarı + saat */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            id="hud-crt-toggle"
            type="button"
            onClick={onToggleCrt}
            aria-pressed={crtOn}
            className={`hud-btn px-2 py-1 text-[10px] sm:text-[11px] ${crtOn ? 'border-ice/50 text-ice' : 'text-mute'}`}
            title="CRT ekran çizgilerini aç/kapat"
          >
            <Monitor size={12} />
            <span className="hidden sm:inline">CRT {crtOn ? 'AÇIK' : 'KAPALI'}</span>
          </button>
          {clock && (
            <span className="hidden items-center gap-1.5 border border-panel-hi bg-void/70 px-2 py-1 font-retro text-base leading-none text-ink min-[420px]:inline-flex">
              <span className="size-1.5 bg-coral" />
              TR {clock}
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}
