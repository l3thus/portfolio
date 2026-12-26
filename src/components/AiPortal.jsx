import { useEffect, useState } from 'react';
import Background from './Background';
import { icons } from '../utils/icons';

const { ArrowLeft, ExternalLink, Terminal } = icons;

const OWL_IDLE = '  ,___,  \n ( O,O ) \n /)   (\\ \n  "   "  ';
const OWL_BLINK = '  ,___,  \n ( -,- ) \n /)   (\\ \n  "   "  ';

export default function AiPortal() {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    let innerTimer;
    let outerTimer;
    const schedule = () => {
      outerTimer = setTimeout(() => {
        setBlinking(true);
        innerTimer = setTimeout(() => {
          setBlinking(false);
          schedule();
        }, 150);
      }, 3200);
    };
    schedule();
    return () => {
      clearTimeout(outerTimer);
      clearTimeout(innerTimer);
    };
  }, []);

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <Background crtOn={false} />

      <main className="mx-auto flex w-full max-w-[600px] flex-1 flex-col justify-center px-4 py-8">
        <section className="console-panel overflow-hidden">
          <div className="console-bar">
            <span className="flex items-center gap-2 text-ink">
              <Terminal size={14} className="text-neon-ink" />
              <span>VOXEL // ÖZEL UZAK ERİŞİM</span>
            </span>
            <span className="tag border-neon-ink/40 text-neon-ink">PAROLA KORUMALI</span>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <pre
                aria-hidden="true"
                className="font-mono text-base leading-tight text-neon-ink drop-shadow-[0_0_10px_rgb(183_148_246/0.4)] select-none"
              >
                {blinking ? OWL_BLINK : OWL_IDLE}
              </pre>
              <h1 className="font-display text-xl text-ink sm:text-2xl">
                Voxel Uzak Bağlantı
              </h1>
              <p className="max-w-md text-sm leading-relaxed text-mute">
                Bilgisayarın açıksa doğrudan ev bilgisayarındaki Voxel’e, kapalıyken Google Colab
                başlatıldığında aynı adresten Colab T4 GPU’ya kullanıcı adı ve parolayla bağlanır.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a href="https://ai.burak-yucel.com.tr" className="btn-accent">
                <ExternalLink size={16} />
                <span>Voxel’e Giriş Yap (ai.burak-yucel.com.tr)</span>
              </a>
              <a
                href="https://colab.research.google.com/"
                target="_blank"
                rel="noreferrer"
                className="btn-quiet"
              >
                <ExternalLink size={14} />
                <span>PC Kapalıysa Google Colab’ı Aç</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-border pt-4 text-xs text-mute">
              <a href="/" className="btn-quiet">
                <ArrowLeft size={14} />
                <span>Ana portföye dön</span>
              </a>
              <span className="font-mono text-[11px]">
                Doğrudan adres: ai.burak-yucel.com.tr
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
