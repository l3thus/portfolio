import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { miniCameraConfig } from '../data/portfolioData';
import { icons } from '../utils/icons';
import { playSound } from '../utils/soundEffects';

const { Camera, Video, Sliders, Refresh, Download, Trash, Expand } = icons;

const SHOTS_KEY = 'portfolio:camera-shots';
const MAX_SHOTS = 6;
const OUT_W = 480;
const OUT_H = 360;
const PIX_W = 160;
const PIX_H = 120;

const CSS_FILTERS = {
  purple: 'contrast(1.08) saturate(1.15) hue-rotate(-10deg) brightness(0.96)',
  gameboy: 'grayscale(1) sepia(1) hue-rotate(55deg) saturate(1.6) contrast(1.25) brightness(0.9)',
  bw: 'grayscale(1) contrast(1.28) brightness(0.98)',
  warm: 'sepia(0.45) contrast(1.08) saturate(1.2) brightness(1.02)',
};

function loadShots() {
  try {
    const raw = sessionStorage.getItem(SHOTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_SHOTS) : [];
  } catch {
    return [];
  }
}

function saveShots(list) {
  try {
    sessionStorage.setItem(SHOTS_KEY, JSON.stringify(list.slice(0, MAX_SHOTS)));
  } catch {
    /* sessionStorage kotası doluysa sessizce geç */
  }
}

/** Kaynak görsel yüklenemezse garanti retro mor İstanbul silueti çizer. */
function drawFallbackScene(ctx, w, h) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#120a28');
  sky.addColorStop(0.55, '#2d1b5c');
  sky.addColorStop(1, '#5b2d86');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Yıldızlar
  ctx.fillStyle = '#f3eff8';
  const stars = [
    [18, 12], [44, 24], [72, 10], [108, 18], [136, 9], [148, 28], [26, 36], [92, 32],
  ];
  stars.forEach(([x, y]) => ctx.fillRect(x, y, 2, 2));

  // Hilal ay
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(122, 16, 10, 10);
  ctx.fillStyle = '#1f1240';
  ctx.fillRect(125, 16, 8, 8);

  // Su yansıması
  ctx.fillStyle = '#140c29';
  ctx.fillRect(0, Math.floor(h * 0.72), w, Math.ceil(h * 0.28));

  // Uzak siluet + Galata kulesi
  ctx.fillStyle = '#0d071d';
  const blocks = [
    [0, 62, 18, 26], [18, 56, 20, 32], [38, 66, 16, 22], [54, 48, 14, 40],
    [68, 60, 22, 28], [90, 64, 18, 24], [108, 54, 20, 34], [128, 60, 32, 28],
  ];
  blocks.forEach(([x, y, bw, bh]) => ctx.fillRect(x, y, bw, bh));
  // Kule külahı
  ctx.fillRect(58, 36, 6, 12);
  ctx.fillRect(59, 30, 4, 6);
  ctx.fillRect(60, 25, 2, 5);

  // Sıcak pencere ışıkları
  ctx.fillStyle = '#fbbf24';
  [[6, 68], [24, 62], [30, 70], [59, 54], [76, 68], [116, 62], [136, 68]].forEach(([x, y]) => {
    ctx.fillRect(x, y, 2, 2);
  });
  ctx.fillStyle = '#f472b6';
  [[22, 74], [82, 72], [120, 70]].forEach(([x, y]) => ctx.fillRect(x, y, 2, 2));

  // Denizdeki ışık çizgileri
  ctx.fillStyle = 'rgba(251, 191, 36, 0.35)';
  ctx.fillRect(56, 92, 10, 2);
  ctx.fillRect(58, 98, 6, 2);
  ctx.fillStyle = 'rgba(183, 148, 246, 0.35)';
  ctx.fillRect(18, 95, 14, 2);
  ctx.fillRect(114, 102, 16, 2);
}

/** Kaynak video/görseli 4:3 (cover) kırparak hedef canvas'a çizer. */
function drawCover(ctx, source, sw, sh, dw, dh, mirror = false) {
  const srcRatio = sw / sh;
  const dstRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let cropW = sw;
  let cropH = sh;

  if (srcRatio > dstRatio) {
    cropW = sh * dstRatio;
    sx = (sw - cropW) / 2;
  } else {
    cropH = sw / dstRatio;
    sy = (sh - cropH) / 2;
  }

  ctx.save();
  if (mirror) {
    ctx.translate(dw, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(source, sx, sy, cropW, cropH, 0, 0, dw, dh);
  ctx.restore();
}

/** Piksel bazlı retro filtre dönüşümleri. */
function applyPixelFilter(ctx, w, h, filterId) {
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  const gbPalette = [
    [15, 56, 15],
    [48, 98, 48],
    [139, 172, 15],
    [155, 188, 15],
  ];

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;

    if (filterId === 'gameboy') {
      const idx = Math.min(3, Math.floor((luma / 256) * 4));
      [d[i], d[i + 1], d[i + 2]] = gbPalette[idx];
    } else if (filterId === 'bw') {
      const c = Math.max(0, Math.min(255, (luma - 128) * 1.32 + 128));
      d[i] = c;
      d[i + 1] = c;
      d[i + 2] = c;
    } else if (filterId === 'warm') {
      d[i] = Math.min(255, r * 1.12 + 18);
      d[i + 1] = Math.min(255, g * 0.99 + 8);
      d[i + 2] = Math.max(0, b * 0.78);
    } else {
      // Mor Retro duotone / sintetik gece tonu
      const t = luma / 255;
      d[i] = Math.min(255, 22 + t * 212);
      d[i + 1] = Math.min(255, 12 + t * 145);
      d[i + 2] = Math.min(255, 48 + t * 204);
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

function getDateStamp() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `'${yy} ${mm} ${dd}`;
}

/**
 * Fotoğrafçılık sekmesi için etkileşimli retro şipşak kamera.
 * Stüdyo sahnelerinde izin gerekmeden hemen çalışır; isteğe bağlı web kamerasını destekler.
 */
export default function MiniCamera({ onOpenLightbox, onPhotoTaken }) {
  const { filters, studioScenes } = miniCameraConfig;

  const [mode, setMode] = useState('studio'); // 'studio' | 'webcam'
  const [sceneIdx, setSceneIdx] = useState(0);
  const [filterIdx, setFilterIdx] = useState(0);
  const [flashing, setFlashing] = useState(false);
  const [camError, setCamError] = useState('');
  const [camLoading, setCamLoading] = useState(false);
  const [shots, setShots] = useState(loadShots);

  const videoRef = useRef(null);
  const imgRef = useRef(null);
  const streamRef = useRef(null);
  const flashTimerRef = useRef(null);
  const shotCounterRef = useRef(0);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopStream();
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    };
  }, [stopStream]);

  // Akış aktifleşince video elementine bağla
  useEffect(() => {
    if (mode === 'webcam' && streamRef.current && videoRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play?.().catch(() => {});
    }
  }, [mode]);

  const toggleWebcam = async () => {
    setCamError('');
    if (mode === 'webcam') {
      stopStream();
      setMode('studio');
      playSound('click');
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setCamError('Tarayıcı kamera erişimini desteklemiyor. Stüdyo modu aktif.');
      playSound('back');
      return;
    }

    setCamLoading(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      setMode('webcam');
      playSound('open');
    } catch {
      stopStream();
      setMode('studio');
      setCamError('Kamera izni verilmedi. Stüdyo modunda poz çekebilirsin.');
      playSound('back');
    } finally {
      setCamLoading(false);
    }
  };

  const capturePhoto = () => {
    const filter = filters[filterIdx];
    const scene = studioScenes[sceneIdx];

    // 1) Küçük pikselli tampon canvas'a çiz
    const low = document.createElement('canvas');
    low.width = PIX_W;
    low.height = PIX_H;
    const lctx = low.getContext('2d', { willReadFrequently: true });
    if (!lctx) return;

    let drewSource = false;
    if (mode === 'webcam' && videoRef.current && videoRef.current.readyState >= 2) {
      try {
        drawCover(
          lctx,
          videoRef.current,
          videoRef.current.videoWidth || PIX_W,
          videoRef.current.videoHeight || PIX_H,
          PIX_W,
          PIX_H,
          true
        );
        drewSource = true;
      } catch {
        drewSource = false;
      }
    } else if (mode === 'studio' && imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      try {
        drawCover(
          lctx,
          imgRef.current,
          imgRef.current.naturalWidth,
          imgRef.current.naturalHeight,
          PIX_W,
          PIX_H,
          false
        );
        drewSource = true;
      } catch {
        drewSource = false;
      }
    }

    if (!drewSource) {
      drawFallbackScene(lctx, PIX_W, PIX_H);
    }

    // 2) Retro filtreyi uygula
    try {
      applyPixelFilter(lctx, PIX_W, PIX_H, filter.id);
    } catch {
      // Tainted canvas güvenlik hatası olursa prosedürel sahneyle yeniden dene
      drawFallbackScene(lctx, PIX_W, PIX_H);
      applyPixelFilter(lctx, PIX_W, PIX_H, filter.id);
    }

    // 3) Net piksel büyütme + vignette + tarih damgası
    const out = document.createElement('canvas');
    out.width = OUT_W;
    out.height = OUT_H;
    const octx = out.getContext('2d');
    if (!octx) return;

    octx.imageSmoothingEnabled = false;
    octx.drawImage(low, 0, 0, OUT_W, OUT_H);

    // Hafif kenar karartma
    const vig = octx.createRadialGradient(
      OUT_W / 2,
      OUT_H / 2,
      OUT_W * 0.25,
      OUT_W / 2,
      OUT_H / 2,
      OUT_W * 0.65
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(7,5,15,0.42)');
    octx.fillStyle = vig;
    octx.fillRect(0, 0, OUT_W, OUT_H);

    // Çok hafif tarama çizgileri
    octx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let y = 0; y < OUT_H; y += 4) {
      octx.fillRect(0, y, OUT_W, 1);
    }

    // Alt sağ retro tarih damgası
    octx.font = 'bold 16px "IBM Plex Mono", monospace';
    octx.textAlign = 'right';
    octx.fillStyle = 'rgba(7,5,15,0.7)';
    octx.fillText(getDateStamp(), OUT_W - 14, OUT_H - 13);
    octx.fillStyle = filter.id === 'gameboy' ? '#9bbc0f' : '#fbbf24';
    octx.fillText(getDateStamp(), OUT_W - 15, OUT_H - 14);

    let dataUrl = '';
    try {
      dataUrl = out.toDataURL('image/png');
    } catch {
      return;
    }

    // Flaş & deklanşör sesi
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    setFlashing(true);
    flashTimerRef.current = setTimeout(() => setFlashing(false), 220);
    playSound('shutter');

    shotCounterRef.current += 1;
    const shotNum = String(shotCounterRef.current).padStart(2, '0');
    const newShot = {
      id: `shot-${Date.now()}-${shotCounterRef.current}`,
      src: dataUrl,
      title: mode === 'webcam' ? `Poz #${shotNum}` : `${scene.label} #${shotNum}`,
      category: 'Mini Kamera',
      location: mode === 'webcam' ? 'Web Kamera' : scene.label,
      meta: `${filter.label} · 1/125s · f/2.0`,
    };

    const next = [newShot, ...shots].slice(0, MAX_SHOTS);
    setShots(next);
    saveShots(next);
    onPhotoTaken?.();
  };

  const cycleFilter = () => {
    setFilterIdx((i) => (i + 1) % filters.length);
    playSound('hover');
  };

  const cycleScene = () => {
    setSceneIdx((i) => (i + 1) % studioScenes.length);
    playSound('hover');
  };

  const deleteShot = (id) => {
    const next = shots.filter((s) => s.id !== id);
    setShots(next);
    saveShots(next);
    playSound('back');
  };

  const clearShots = () => {
    setShots([]);
    saveShots([]);
    playSound('back');
  };

  const downloadShot = (shot, idx) => {
    const a = document.createElement('a');
    a.href = shot.src;
    a.download = `burak-kamera-${String(idx + 1).padStart(2, '0')}.png`;
    a.click();
    playSound('click');
  };

  const activeFilter = filters[filterIdx];
  const activeScene = studioScenes[sceneIdx];

  return (
    <div className="space-y-4">
      <div className="console-panel overflow-hidden">
        {/* Kamera üst şeridi */}
        <div className="console-bar">
          <div className="flex items-center gap-2">
            <span
              className={`size-2 animate-led-pulse ${mode === 'webcam' ? 'bg-mint' : 'bg-rose'}`}
              aria-hidden="true"
            />
            <span className="text-ink/90">{mode === 'webcam' ? 'CANLI' : 'VİZÖR'}</span>
            <span className="text-mute/70">·</span>
            <span className="tabular-nums">{shots.length}/{MAX_SHOTS}</span>
          </div>
          <button
            id="camera-toggle-webcam"
            type="button"
            onClick={toggleWebcam}
            disabled={camLoading}
            className="inline-flex items-center gap-1.5 border border-border bg-panel px-2 py-0.5 font-mono text-[11px] normal-case tracking-normal text-ink/90 transition-colors hover:border-ice/70 hover:text-ice"
          >
            <Video size={12} />
            <span>{camLoading ? 'Açılıyor...' : mode === 'webcam' ? 'Stüdyo' : 'Kamera'}</span>
          </button>
        </div>

        {/* Vizör */}
        <div className="p-3">
          <div className="relative aspect-[16/10] w-full overflow-hidden border-2 border-border bg-deep">
            {mode === 'webcam' ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="h-full w-full -scale-x-100 object-cover"
                style={{ filter: CSS_FILTERS[activeFilter.id] }}
              />
            ) : (
              <img
                ref={imgRef}
                src={activeScene.src}
                alt={activeScene.label}
                className="h-full w-full object-cover"
                style={{
                  imageRendering: 'pixelated',
                  filter: CSS_FILTERS[activeFilter.id],
                }}
              />
            )}

            {/* Vizör köşe işaretleri & odak noktası */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 p-2.5">
              <span className="absolute left-2.5 top-2.5 h-3 w-3 border-l-2 border-t-2 border-ink/70" />
              <span className="absolute right-2.5 top-2.5 h-3 w-3 border-r-2 border-t-2 border-ink/70" />
              <span className="absolute bottom-7 left-2.5 h-3 w-3 border-b-2 border-l-2 border-ink/70" />
              <span className="absolute bottom-7 right-2.5 h-3 w-3 border-b-2 border-r-2 border-ink/70" />
              <span className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 border border-ink/40" />
            </div>

            {/* Alt bilgi şeridi */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-void/75 px-2.5 py-1 font-mono text-[11px] text-ink/90">
              <span className="truncate">1/125s · f/2.0 · ISO 400</span>
              <span className="shrink-0 text-ice">{activeFilter.label}</span>
            </div>

            {/* Deklanşör flaşı */}
            {flashing && (
              <div
                aria-hidden="true"
                className="animate-shutter-flash pointer-events-none absolute inset-0 bg-white"
              />
            )}
          </div>

          {camError && (
            <p className="mt-2 border border-gold/40 bg-deep px-2.5 py-1.5 font-sans text-xs text-gold">
              {camError}
            </p>
          )}

          {/* Kontrol butonları */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              id="camera-shutter"
              type="button"
              onClick={capturePhoto}
              className="btn-accent px-3 py-1.5 text-xs"
            >
              <Camera size={14} />
              <span>Fotoğraf Çek</span>
            </button>

            <button
              id="camera-filter"
              type="button"
              onClick={cycleFilter}
              className="btn-quiet px-2.5 py-1.5 text-[11px]"
              title="Filtre değiştir"
            >
              <Sliders size={13} className="text-rose" />
              <span>{activeFilter.label}</span>
            </button>

            {mode === 'studio' && (
              <button
                id="camera-scene"
                type="button"
                onClick={cycleScene}
                className="btn-quiet px-2.5 py-1.5 text-[11px]"
                title="Stüdyo sahnesini değiştir"
              >
                <Refresh size={13} className="text-ice" />
                <span>Sahne</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Polaroid film şeridi */}
      {shots.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-mute">
              Film şeridi ({shots.length})
            </span>
            {shots.length > 1 && (
              <button
                id="camera-clear-shots"
                type="button"
                onClick={clearShots}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-mute transition-colors hover:text-rose"
              >
                <Trash size={11} />
                <span>Temizle</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <AnimatePresence initial={false}>
              {shots.map((shot, idx) => (
                <motion.div
                  key={shot.id}
                  layout
                  initial={{ opacity: 0, y: -8, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.16 }}
                  className="border-2 border-border bg-deep p-1.5 pb-2"
                >
                  <button
                    type="button"
                    data-camera-shot="true"
                    onClick={() => onOpenLightbox?.(shots, idx)}
                    className="group relative block aspect-[4/3] w-full overflow-hidden border border-border/70 bg-void outline-none"
                    aria-label={`${shot.title} fotoğrafını büyüt`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.title}
                      className="h-full w-full object-cover"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <span className="absolute right-1 top-1 grid size-5 place-items-center bg-void/75 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand size={11} />
                    </span>
                  </button>
                  <div className="mt-1.5 flex items-center justify-between gap-1">
                    <span className="truncate font-mono text-[11px] text-ink/85">
                      {shot.title}
                    </span>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => downloadShot(shot, idx)}
                        className="text-mute transition-colors hover:text-ice"
                        aria-label={`${shot.title} indir`}
                        title="İndir"
                      >
                        <Download size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteShot(shot.id)}
                        className="text-mute transition-colors hover:text-rose"
                        aria-label={`${shot.title} sil`}
                        title="Sil"
                      >
                        <Trash size={12} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
