/** Arka plan katmanı: 16-bit alacakaranlık İstanbul silüeti + yumuşak mor perde + isteğe bağlı CRT. */
export default function Background({ crtOn = true }) {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
        <img
          src="/bg-istanbul.png"
          alt=""
          className="pixelated h-full w-full object-cover object-bottom opacity-85"
        />
        {/* Okunabilirlik için yumuşak gece moru gradyan perde */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(13_8_28/0.68)_0%,rgb(13_8_28/0.34)_38%,rgb(13_8_28/0.52)_72%,rgb(7_4_16/0.84)_100%)]" />
        {/* Hafif kenar vinyeti */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgb(7_4_16/0.55)_100%)]" />
      </div>
      {crtOn && <div aria-hidden="true" className="crt-overlay" />}
    </>
  );
}
