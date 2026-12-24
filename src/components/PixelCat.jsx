import { useState } from 'react';
import { playSound } from '../utils/soundEffects';

/** Pencere başlık çubuğunun üstünde oturan etkileşimli piksel kedi.
 *  Tıklandığında: uyanık → mutlu (♥) → uyuyor (zzZ) döngüsüne girer ve
 *  üst bileşenden yer değiştirmesini isteyebilir. */
export default function PixelCat({ onPet, className = '' }) {
  const [mood, setMood] = useState('awake'); // 'awake' | 'happy' | 'sleep'

  const handleClick = () => {
    playSound('cat');
    const next = mood === 'awake' ? 'happy' : mood === 'happy' ? 'sleep' : 'awake';
    setMood(next);
    onPet?.(next);
  };

  return (
    <button
      id="pixel-cat"
      type="button"
      onClick={handleClick}
      aria-label="Piksel kediyi sev"
      title={mood === 'sleep' ? 'zzZ... (tıkla, uyandır)' : 'Miyav! (tıkla)'}
      className={`group relative select-none focus-visible:outline-ice ${className}`}
    >
      {/* Uçan minik durum simgesi */}
      {mood === 'happy' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-2 animate-icon-hop font-mono text-[11px] font-bold text-coral"
        >
          ♥
        </span>
      )}
      {mood === 'sleep' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 right-0 animate-icon-hop font-retro text-sm leading-none text-ice"
        >
          zzZ
        </span>
      )}

      <svg
        width="42"
        height="32"
        viewBox="0 0 21 16"
        shapeRendering="crispEdges"
        className="drop-shadow-[2px_2px_0_#070410] transition-transform duration-100 group-hover:-translate-y-0.5"
        aria-hidden="true"
      >
        {/* kuyruk */}
        <rect x="0" y="7" width="2" height="5" fill="#0d081c" />
        <rect x="1" y="6" width="2" height="2" fill="#0d081c" />
        <rect x="1" y="8" width="1" height="3" fill="#f59e0b" />
        <rect x="2" y="7" width="1" height="1" fill="#f59e0b" />
        {/* gövde dış hat */}
        <rect x="2" y="8" width="11" height="7" fill="#0d081c" />
        {/* kafa dış hat */}
        <rect x="10" y="1" width="2" height="3" fill="#0d081c" />
        <rect x="17" y="1" width="2" height="3" fill="#0d081c" />
        <rect x="10" y="3" width="10" height="7" fill="#0d081c" />
        {/* patiler */}
        <rect x="4" y="14" width="3" height="2" fill="#0d081c" />
        <rect x="11" y="14" width="3" height="2" fill="#0d081c" />
        {/* gövde kürk */}
        <rect x="3" y="9" width="9" height="5" fill="#f59e0b" />
        <rect x="4" y="9" width="1" height="2" fill="#b45309" />
        <rect x="7" y="9" width="1" height="2" fill="#b45309" />
        <rect x="3" y="13" width="9" height="1" fill="#d97706" />
        {/* mor tasma */}
        <rect x="10" y="9" width="6" height="1" fill="#a855f7" />
        <rect x="13" y="9" width="1" height="1" fill="#67e8f9" />
        {/* kulak içi & kafa */}
        <rect x="11" y="2" width="1" height="2" fill="#fb7185" />
        <rect x="17" y="2" width="1" height="2" fill="#fb7185" />
        <rect x="11" y="4" width="8" height="5" fill="#f59e0b" />
        <rect x="14" y="4" width="2" height="1" fill="#b45309" />
        <rect x="12" y="4" width="2" height="1" fill="#fde68a" />
        {/* gözler & burun */}
        {mood === 'sleep' ? (
          <>
            <rect x="12" y="6" width="2" height="1" fill="#0d081c" />
            <rect x="16" y="6" width="2" height="1" fill="#0d081c" />
          </>
        ) : mood === 'happy' ? (
          <>
            <rect x="12" y="5" width="2" height="1" fill="#0d081c" />
            <rect x="16" y="5" width="2" height="1" fill="#0d081c" />
          </>
        ) : (
          <>
            <rect x="12" y="5" width="2" height="2" fill="#0d081c" />
            <rect x="16" y="5" width="2" height="2" fill="#0d081c" />
            <rect x="12" y="5" width="1" height="1" fill="#67e8f9" />
            <rect x="16" y="5" width="1" height="1" fill="#67e8f9" />
          </>
        )}
        <rect x="15" y="7" width="1" height="1" fill="#fb7185" />
        {/* pati ucu */}
        <rect x="5" y="14" width="1" height="1" fill="#f6f1e7" />
        <rect x="12" y="14" width="1" height="1" fill="#f6f1e7" />
      </svg>
    </button>
  );
}
