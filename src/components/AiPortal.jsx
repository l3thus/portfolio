import { useEffect, useState } from 'react';
import Background from './Background';
import { icons } from '../utils/icons';
import {
  AUTO_KEY,
  ENDPOINT_KEY,
  buildLaunchUrl,
  parseVoxelEndpoint,
} from '../utils/voxelGate';

const { ArrowLeft, Check, ExternalLink, Terminal, Trash } = icons;

const OWL_IDLE = '  ,___,  \n ( O,O ) \n /)   (\\ \n  "   "  ';
const OWL_BLINK = '  ,___,  \n ( -,- ) \n /)   (\\ \n  "   "  ';

function loadSavedEndpoint() {
  try {
    const raw = localStorage.getItem(ENDPOINT_KEY);
    if (!raw) return '';
    const parsed = parseVoxelEndpoint(raw);
    return parsed.ok ? parsed.url : '';
  } catch {
    return '';
  }
}

function loadAutoRedirect() {
  try {
    return localStorage.getItem(AUTO_KEY) === '1';
  } catch {
    return false;
  }
}

export default function AiPortal() {
  const [savedUrl, setSavedUrl] = useState(loadSavedEndpoint);
  const [endpointInput, setEndpointInput] = useState(loadSavedEndpoint);
  const [pin, setPin] = useState('');
  const [autoRedirect, setAutoRedirect] = useState(loadAutoRedirect);
  const [countdown, setCountdown] = useState(() => {
    const initial = loadSavedEndpoint();
    const stay = typeof window !== 'undefined' && window.location.hash === '#stay';
    return initial && loadAutoRedirect() && !stay ? 2 : 0;
  });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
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

  useEffect(() => {
    if (countdown <= 0 || !savedUrl) return undefined;
    const timer = setTimeout(() => {
      if (countdown === 1) {
        const launch = buildLaunchUrl(savedUrl, '');
        if (launch.ok) window.location.assign(launch.url);
        setCountdown(0);
      } else {
        setCountdown((prev) => prev - 1);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [countdown, savedUrl]);

  const handleSave = () => {
    setError('');
    setNotice('');
    const parsed = parseVoxelEndpoint(endpointInput);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    try {
      localStorage.setItem(ENDPOINT_KEY, parsed.url);
    } catch {
      /* gizli sekme */
    }
    setSavedUrl(parsed.url);
    setEndpointInput(parsed.url);
    setNotice('Adres yalnızca bu tarayıcıya kaydedildi.');
  };

  const handleClear = () => {
    setError('');
    setNotice('');
    setCountdown(0);
    try {
      localStorage.removeItem(ENDPOINT_KEY);
      localStorage.removeItem(AUTO_KEY);
    } catch {
      /* yoksay */
    }
    setSavedUrl('');
    setEndpointInput('');
    setPin('');
    setAutoRedirect(false);
    setNotice('Kayıtlı adres temizlendi.');
  };

  const handleAutoToggle = (checked) => {
    setAutoRedirect(checked);
    setCountdown(0);
    try {
      if (checked) localStorage.setItem(AUTO_KEY, '1');
      else localStorage.removeItem(AUTO_KEY);
    } catch {
      /* yoksay */
    }
  };

  const handleLaunch = (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setCountdown(0);
    const candidate = endpointInput.trim() || savedUrl;
    const launch = buildLaunchUrl(candidate, pin);
    if (!launch.ok) {
      setError(launch.error);
      return;
    }
    try {
      const parsed = parseVoxelEndpoint(candidate);
      if (parsed.ok) {
        localStorage.setItem(ENDPOINT_KEY, parsed.url);
        setSavedUrl(parsed.url);
        setEndpointInput(parsed.url);
      }
    } catch {
      /* gizli sekme */
    }
    window.location.assign(launch.url);
  };

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <Background crtOn={false} />

      <main className="mx-auto flex w-full max-w-[640px] flex-1 flex-col justify-center px-4 py-8">
        <section className="console-panel overflow-hidden">
          <div className="console-bar">
            <span className="flex items-center gap-2 text-ink">
              <Terminal size={14} className="text-neon-ink" />
              <span>VOXEL // TAILSCALE KAPISI</span>
            </span>
            <span className="flex items-center gap-1.5 text-mint">
              <span className="animate-led-pulse inline-block size-2 bg-mint" />
              <span>ÖZEL AĞ</span>
            </span>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <pre
                aria-hidden="true"
                className="font-mono text-base leading-tight text-neon-ink drop-shadow-[0_0_10px_rgb(183_148_246/0.4)] select-none"
              >
                {blinking ? OWL_BLINK : OWL_IDLE}
              </pre>
              <span className="tag border-neon-ink/40 text-neon-ink">
                HALKA AÇIK ERİŞİM KAPALI · YALNIZCA TAILSCALE
              </span>
              <h1 className="font-display text-xl text-ink sm:text-2xl">
                Voxel Özel Bağlantı Kapısı
              </h1>
              <p className="max-w-lg text-sm leading-relaxed text-mute">
                Bu sayfa yalnızca statik bir yönlendirme kapısıdır; sohbet, dosya veya sunucu verisi
                barındırmaz. Kişisel Tailscale ağında olmayan ziyaretçiler bilgisayarına erişemez.
              </p>
            </div>

            {countdown > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-neon-ink/50 bg-deep/90 px-4 py-3 text-sm">
                <span className="font-mono text-ink">
                  {countdown} sn içinde kayıtlı Voxel adresine yönlendiriliyor…
                </span>
                <button
                  type="button"
                  onClick={() => setCountdown(0)}
                  className="btn-quiet text-xs"
                >
                  İptal / Ayarları Düzenle
                </button>
              </div>
            )}

            <form onSubmit={handleLaunch} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="voxel-endpoint" className="block font-mono text-xs text-ink">
                  Tailscale Voxel Adresi (sadece bu tarayıcıda tutulur)
                </label>
                <input
                  id="voxel-endpoint"
                  type="text"
                  value={endpointInput}
                  onChange={(e) => setEndpointInput(e.target.value)}
                  placeholder="http://bilgisayar.tailnet.ts.net:18765"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full border-2 border-border bg-deep px-3 py-2.5 font-mono text-sm text-ink placeholder:text-mute/55 focus:border-neon-ink focus:outline-none"
                />
                <p className="label-muted">
                  Bilgisayarda Voxel → Telefonu bağla penceresinden Tailscale adresini kopyalayabilirsin.
                </p>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="voxel-pin" className="block font-mono text-xs text-ink">
                  8 Haneli Eşleştirme Kodu (isteğe bağlı, kaydedilmez)
                </label>
                <input
                  id="voxel-pin"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={8}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 8))}
                  placeholder="00000000"
                  className="w-full border-2 border-border bg-deep px-3 py-2.5 font-mono text-base tracking-[0.3em] text-ink placeholder:text-mute/45 focus:border-neon-ink focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-mute">
                <input
                  type="checkbox"
                  checked={autoRedirect}
                  onChange={(e) => handleAutoToggle(e.target.checked)}
                  className="size-4 accent-neon"
                />
                <span>Bu cihazda kayıtlı Tailscale adresi varsa açılışta otomatik bağlan</span>
              </label>

              {error && (
                <p role="alert" className="border border-rose/50 bg-rose/10 px-3 py-2 font-mono text-xs text-rose">
                  {error}
                </p>
              )}

              {notice && !error && (
                <p className="flex items-center gap-2 border border-mint/40 bg-mint/10 px-3 py-2 font-mono text-xs text-mint">
                  <Check size={14} />
                  <span>{notice}</span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button type="submit" className="btn-accent flex-1 sm:flex-none">
                  <ExternalLink size={16} />
                  <span>Voxel’e Bağlan (Tailscale)</span>
                </button>
                <button type="button" onClick={handleSave} className="btn-quiet">
                  <Check size={14} />
                  <span>Adresi Kaydet</span>
                </button>
                <button type="button" onClick={handleClear} className="btn-quiet" aria-label="Kayıtlı adresi temizle">
                  <Trash size={14} />
                  <span>Kaydı Temizle</span>
                </button>
              </div>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-border pt-4 text-xs text-mute">
              <a href="/" className="btn-quiet">
                <ArrowLeft size={14} />
                <span>Ana portföye dön</span>
              </a>
              <span className="font-mono text-[11px]">
                Tailscale kapalıysa bağlantı zaman aşımına uğrar.
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
