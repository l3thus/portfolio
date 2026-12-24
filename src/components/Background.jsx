/** Sakin alacakaranlık İstanbul piksel arka planı + parlayan yıldızlar + isteğe bağlı CRT. */
const STARS = [
  { left: '12%', top: '14%', delay: '0s' },
  { left: '28%', top: '9%', delay: '0.8s' },
  { left: '47%', top: '18%', delay: '1.4s' },
  { left: '66%', top: '11%', delay: '0.4s' },
  { left: '81%', top: '19%', delay: '1.9s' },
  { left: '91%', top: '8%', delay: '1.1s' },
];

export default function Background({ crtOn = false }) {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
        <img
          src="/bg-istanbul.png"
          alt=""
          className="h-full w-full object-cover object-bottom opacity-65"
          style={{ imageRendering: 'pixelated' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/75 via-void/60 to-void/90" />
        {STARS.map((s) => (
          <span
            key={s.left + s.top}
            className="animate-star-twinkle absolute size-[3px] bg-ink/80"
            style={{ left: s.left, top: s.top, animationDelay: s.delay }}
          />
        ))}
      </div>
      {crtOn && <div aria-hidden="true" className="crt-overlay pointer-events-none fixed inset-0 z-[55]" />}
    </>
  );
}
