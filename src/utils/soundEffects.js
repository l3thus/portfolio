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

/** Kısa beyaz gürültü (kamera deklanşör sesi için). */
function noiseBurst({ duration = 0.045, frequency = 1800, gain = 0.06, delay = 0 }) {
  const ac = getCtx();
  if (!ac) return;
  const sampleRate = ac.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * duration));
  const buffer = ac.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  const source = ac.createBufferSource();
  source.buffer = buffer;

  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = 0.9;

  const amp = ac.createGain();
  const t0 = ac.currentTime + delay;
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  source.connect(filter).connect(amp).connect(master);
  source.start(t0);
  source.stop(t0 + duration + 0.01);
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
  // Eski uyumluluk için hafif tatlı tını
  cat: () => {
    tone({ from: 620, to: 880, duration: 0.09, type: 'triangle', gain: 0.035 });
    tone({ from: 880, to: 720, duration: 0.11, type: 'sine', gain: 0.03, delay: 0.08 });
  },
  // Baykuş "huu-huu" sesi (sevildiğinde)
  hoot: () => {
    tone({ from: 520, to: 430, duration: 0.11, type: 'triangle', gain: 0.045 });
    tone({ from: 470, to: 380, duration: 0.15, type: 'triangle', gain: 0.04, delay: 0.11 });
  },
  // Baykuş besleme — çıtır 3 notalı "nom nom"
  feed: () => {
    tone({ from: 580, to: 700, duration: 0.055, type: 'square', gain: 0.018, delay: 0 });
    tone({ from: 640, to: 780, duration: 0.055, type: 'square', gain: 0.018, delay: 0.07 });
    tone({ from: 760, to: 940, duration: 0.07, type: 'square', gain: 0.02, delay: 0.14 });
  },
  // Mini kamera deklanşör sesi
  shutter: () => {
    noiseBurst({ duration: 0.045, frequency: 1800, gain: 0.07 });
    tone({ from: 1200, to: 420, duration: 0.035, type: 'triangle', gain: 0.04 });
    tone({ from: 900, to: 320, duration: 0.045, type: 'triangle', gain: 0.035, delay: 0.04 });
  },
  // Başarım / easter egg kilidi açılma sesi
  unlock: () => {
    const notes = [523, 659, 784, 1046];
    notes.forEach((f, i) => {
      tone({ from: f, duration: 0.09, type: 'triangle', gain: 0.04, delay: i * 0.065 });
    });
  },
  // Klasik 1-UP Konami melodisi
  konami: () => {
    const notes = [659, 784, 1318, 1046, 1174, 1568];
    notes.forEach((f, i) => {
      tone({ from: f, duration: 0.085, type: 'square', gain: 0.022, delay: i * 0.075 });
    });
  },
};

/** Bir UI sesi çalar: playSound('hover' | 'click' | 'open' | 'back' | 'toggle' | 'hoot' | 'feed' | 'shutter' | 'unlock' | 'konami') */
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
