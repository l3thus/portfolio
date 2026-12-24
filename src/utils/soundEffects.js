/* =============================================================================
 *  UI SES EFEKTLERİ — Web Audio API ile üretilir, MP3/WAV dosyası gerekmez.
 *  Varsayılan olarak KAPALI. Üst HUD'daki [SES] butonu ile açılıp kapanır ve
 *  tercih tarayıcıda (localStorage) hatırlanır.
 * ========================================================================== */

const STORAGE_KEY = 'portfolio:sound';
let ctx = null;
let master = null;
let enabled = false;

try {
  enabled = localStorage.getItem(STORAGE_KEY) === 'on';
} catch {
  enabled = false;
}

function getCtx() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0.5; // genel ses seviyesi
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/** Tek bir yumuşak ton çalar (frekans kaydırma destekli). */
function tone({ from, to = from, duration = 0.08, type = 'sine', gain = 0.05, delay = 0 }) {
  const ac = getCtx();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const filter = ac.createBiquadFilter();

  filter.type = 'lowpass';
  filter.frequency.value = 4200;

  osc.type = type;
  osc.frequency.setValueAtTime(from, t0);
  osc.frequency.exponentialRampToValueAtTime(Math.max(to, 1), t0 + duration);

  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  osc.connect(filter).connect(amp).connect(master);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

const presets = {
  // Kart üzerine gelme / seçim değiştirme — çok kısa, hafif "tik"
  hover: () => tone({ from: 1650, to: 1400, duration: 0.045, type: 'sine', gain: 0.025 }),
  // Buton tıklama
  click: () => {
    tone({ from: 900, to: 700, duration: 0.06, type: 'triangle', gain: 0.04 });
  },
  // Bölüm açma — yükselen iki nota
  open: () => {
    tone({ from: 520, to: 780, duration: 0.12, type: 'triangle', gain: 0.045 });
    tone({ from: 780, to: 1170, duration: 0.16, type: 'sine', gain: 0.035, delay: 0.07 });
  },
  // Geri dönme — alçalan nota
  back: () => tone({ from: 700, to: 380, duration: 0.14, type: 'triangle', gain: 0.04 }),
  // Ses açıldığında onay sesi
  toggle: () => {
    tone({ from: 660, duration: 0.07, type: 'sine', gain: 0.04 });
    tone({ from: 990, duration: 0.09, type: 'sine', gain: 0.035, delay: 0.06 });
  },
  // Piksel kediyi sevince çıkan yumuşak mırıltı / miyav tınısı
  cat: () => {
    tone({ from: 620, to: 880, duration: 0.09, type: 'triangle', gain: 0.035 });
    tone({ from: 880, to: 720, duration: 0.11, type: 'sine', gain: 0.03, delay: 0.08 });
  },
};

/** Bir UI sesi çalar: playSound('hover' | 'click' | 'open' | 'back' | 'toggle' | 'cat') */
export function playSound(name) {
  if (!enabled) return;
  try {
    presets[name]?.();
  } catch {
    /* ses hataları arayüzü asla bozmamalı */
  }
}

export function isSoundEnabled() {
  return enabled;
}

export function setSoundEnabled(value) {
  enabled = Boolean(value);
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
  } catch {
    /* gizli sekme vb. */
  }
  if (enabled) {
    getCtx();
    presets.toggle();
  }
  return enabled;
}
