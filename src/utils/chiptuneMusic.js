/* =============================================================================
 *  8-BIT CHIPTUNE ARKA PLAN MÜZİĞİ — Web Audio API ile sıfırdan üretilir.
 *  Dışarıdan MP3 gerektirmez; ~116 BPM, Do Majör (C Major) neşeli, sıkmayan
 *  16 ölçülük (128 adım, ~33 sn) özgün retro konsol / pixel-lobi melodisi.
 * ========================================================================== */

const BPM = 116;
const STEP_DUR = 60 / BPM / 2; // sekizlik nota süresi (~0.258s)
const TOTAL_STEPS = 128; // 16 ölçü x 8 sekizlik adım (~33s döngü)
const TARGET_GAIN = 0.16;

// Nota → Frekans (Hz) dönüşümü
const NOTE_INDEX = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
  'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11,
};

function hz(note) {
  if (!note) return 0;
  const match = /^([A-G][#b]?)(-?\d)$/.exec(note);
  if (!match) return 0;
  const midi = (Number(match[2]) + 1) * 12 + NOTE_INDEX[match[1]];
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 16 ölçülük neşeli senkoplu melodi (A, A', B, B') — 128 adım
const _ = null;
const LEAD = [
  // Ölçü 1 (C): neşeli giriş zıplaması
  'E5', _, 'E5', 'G5', _, 'E5', 'C5', _,
  // Ölçü 2 (G/B): sıcak yükseliş
  'D5', _, 'G5', _, 'F5', 'E5', 'D5', _,
  // Ölçü 3 (Am): tatlı iniş-çıkış
  'C5', _, 'E5', 'A5', _, 'G5', 'E5', _,
  // Ölçü 4 (F → G): nefes alma
  'F5', _, 'E5', 'D5', _, 'B4', 'G4', _,

  // Ölçü 5 (C): varyasyon A'
  'E5', _, 'G5', 'A5', _, 'G5', 'E5', _,
  // Ölçü 6 (Em): parlak adım
  'B4', _, 'E5', _, 'G5', 'F#5', 'E5', _,
  // Ölçü 7 (F): yüksek tatlı nota
  'A5', _, 'G5', 'F5', _, 'E5', 'D5', _,
  // Ölçü 8 (G → C): çözülüm
  'G5', _, 'D5', 'E5', 'C5', _, _, _,

  // Ölçü 9 (Fmaj7): rahat köprü B
  'C5', _, 'F5', 'A5', _, 'G5', 'F5', _,
  // Ölçü 10 (Em7): yumuşak süzülüş
  'E5', _, 'B4', 'G5', _, 'E5', 'D5', _,
  // Ölçü 11 (Dm7): hafif yürüyüş
  'F5', _, 'A5', 'D5', _, 'F5', 'E5', _,
  // Ölçü 12 (G7): geri dönüş hazırlığı
  'D5', _, 'G5', _, 'B5', 'A5', 'G5', _,

  // Ölçü 13 (C): B' neşeli kapanış
  'E5', _, 'G5', 'C6', _, 'G5', 'E5', _,
  // Ölçü 14 (F): parlak dönüş
  'A5', _, 'F5', 'C6', _, 'A5', 'G5', _,
  // Ölçü 15 (Dm7 → G7): klasik oyun turnaround'ı
  'F5', 'E5', 'D5', 'F5', 'G5', _, 'D5', _,
  // Ölçü 16 (C): temiz kilit
  'E5', _, 'D5', 'C5', 'C5', _, _, _,
];

// Yürüyen klasik NES üçgen bas hattı (her ölçüde 8 sekizlik adım)
const BASS_BARS = [
  ['C3', _, 'G2', _, 'C3', _, 'G2', _], // 1 C
  ['B2', _, 'G2', _, 'D3', _, 'G2', _], // 2 G/B
  ['A2', _, 'E2', _, 'A2', _, 'E2', _], // 3 Am
  ['F2', _, 'C3', _, 'G2', _, 'D3', _], // 4 F → G

  ['C3', _, 'G2', _, 'E3', _, 'G2', _], // 5 C
  ['E2', _, 'B2', _, 'E3', _, 'B2', _], // 6 Em
  ['F2', _, 'C3', _, 'F3', _, 'C3', _], // 7 F
  ['G2', _, 'B2', 'D3', 'C3', _, 'G2', _], // 8 G → C

  ['F2', _, 'C3', _, 'F3', _, 'C3', _], // 9 Fmaj7
  ['E2', _, 'B2', _, 'E3', _, 'B2', _], // 10 Em7
  ['D2', _, 'A2', _, 'D3', _, 'A2', _], // 11 Dm7
  ['G2', _, 'D3', _, 'G3', _, 'D3', _], // 12 G7

  ['C3', _, 'G2', _, 'C3', _, 'E3', _], // 13 C
  ['F2', _, 'C3', _, 'F3', _, 'A2', _], // 14 F
  ['D2', _, 'A2', _, 'G2', _, 'B2', 'D3'], // 15 Dm7 → G7
  ['C3', _, 'G2', _, 'C3', _, _, _], // 16 C
];
const BASS = BASS_BARS.flat();

// Yumuşak sinüs arpej akorları
const ARP_CHORDS = [
  ['C4', 'E4', 'G4', 'B4'], // 1
  ['G3', 'B3', 'D4', 'G4'], // 2
  ['A3', 'C4', 'E4', 'G4'], // 3
  ['F3', 'A3', 'C4', 'D4'], // 4
  ['C4', 'E4', 'G4', 'C5'], // 5
  ['E3', 'G3', 'B3', 'D4'], // 6
  ['F3', 'A3', 'C4', 'E4'], // 7
  ['G3', 'B3', 'D4', 'F4'], // 8
  ['F3', 'A3', 'C4', 'E4'], // 9
  ['E3', 'G3', 'B3', 'D4'], // 10
  ['D3', 'F3', 'A3', 'C4'], // 11
  ['G3', 'B3', 'D4', 'F4'], // 12
  ['C4', 'E4', 'G4', 'B4'], // 13
  ['F3', 'A3', 'C4', 'E4'], // 14
  ['D3', 'F3', 'A3', 'B3'], // 15
  ['C4', 'E4', 'G4', 'C5'], // 16
];

let ctx = null;
let master = null;
let noiseBuffer = null;
let timerId = null;
let nextTime = 0;
let step = 0;
let playing = false;
let wantPlaying = false;
let visibilityBound = false;

function ensureContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    // Çok kısa hi-hat / perküsyon dokusu için beyaz gürültü tamponu
    const len = Math.floor(ctx.sampleRate * 0.025);
    noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function playVoice({ freq, start, duration, type, gain, cutoff }) {
  if (!ctx || !master || !freq) return;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  filter.type = 'lowpass';
  filter.frequency.value = cutoff;
  filter.Q.value = type === 'square' ? 0.8 : 0.5;

  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(filter).connect(amp).connect(master);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function playHat(start) {
  if (!ctx || !master || !noiseBuffer) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 6000;

  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0.025, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + 0.018);

  src.connect(filter).connect(amp).connect(master);
  src.start(start);
  src.stop(start + 0.022);
}

function scheduleStep(idx, time) {
  const leadNote = LEAD[idx];
  if (leadNote) {
    // Uzun notaları hafif uzatarak melodiyi akıcı tut
    const nextEmpty = LEAD[(idx + 1) % TOTAL_STEPS] === null;
    const dur = nextEmpty ? STEP_DUR * 1.45 : STEP_DUR * 0.86;
    playVoice({
      freq: hz(leadNote),
      start: time,
      duration: dur,
      type: 'square',
      gain: 0.14,
      cutoff: 1550,
    });
  }

  const bassNote = BASS[idx];
  if (bassNote) {
    playVoice({
      freq: hz(bassNote),
      start: time,
      duration: STEP_DUR * 1.4,
      type: 'triangle',
      gain: 0.24,
      cutoff: 900,
    });
  }

  // Yumuşak sinüs arpej eşliği
  const bar = Math.floor(idx / 8);
  const chord = ARP_CHORDS[bar];
  const arpNote = chord[idx % 4];
  playVoice({
    freq: hz(arpNote),
    start: time,
    duration: STEP_DUR * 0.82,
    type: 'sine',
    gain: 0.08,
    cutoff: 2200,
  });

  // Off-beat hafif ritim tıklaması
  if (idx % 2 === 1) {
    playHat(time);
  }
}

function scheduler() {
  if (!ctx || !playing) return;
  const lookahead = 0.15;
  while (nextTime < ctx.currentTime + lookahead) {
    scheduleStep(step, nextTime);
    nextTime += STEP_DUR;
    step = (step + 1) % TOTAL_STEPS;
  }
}

function handleVisibilityChange() {
  if (!wantPlaying) return;
  if (document.visibilityState === 'hidden') {
    pauseInternal();
  } else {
    resumeInternal();
  }
}

function bindVisibility() {
  if (visibilityBound || typeof document === 'undefined') return;
  document.addEventListener('visibilitychange', handleVisibilityChange);
  visibilityBound = true;
}

function pauseInternal() {
  if (!playing) return;
  playing = false;
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  if (ctx && master) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), t);
    master.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  }
}

let unlockBound = false;

function removeUnlockListeners() {
  if (!unlockBound || typeof window === 'undefined') return;
  window.removeEventListener('pointerdown', handleGestureUnlock, true);
  window.removeEventListener('keydown', handleGestureUnlock, true);
  window.removeEventListener('touchstart', handleGestureUnlock, true);
  unlockBound = false;
}

function handleGestureUnlock(e) {
  if (e?.target?.closest?.('#hud-music-toggle')) return;
  removeUnlockListeners();
  if (!wantPlaying) return;
  resumeInternal();
}

function bindUnlockListeners() {
  if (unlockBound || typeof window === 'undefined') return;
  window.addEventListener('pointerdown', handleGestureUnlock, { capture: true, passive: true });
  window.addEventListener('keydown', handleGestureUnlock, { capture: true, passive: true });
  window.addEventListener('touchstart', handleGestureUnlock, { capture: true, passive: true });
  unlockBound = true;
}

function resumeInternal() {
  const ac = ensureContext();
  if (!ac || !master || playing) return;

  if (ac.state === 'suspended') {
    ac.resume().then(() => {
      if (wantPlaying && ac.state === 'running') {
        removeUnlockListeners();
        resumeInternal();
      }
    }).catch(() => {});
    bindUnlockListeners();
    return;
  }

  removeUnlockListeners();
  playing = true;
  const t = ac.currentTime;
  master.gain.cancelScheduledValues(t);
  master.gain.setValueAtTime(0.0001, t);
  master.gain.exponentialRampToValueAtTime(TARGET_GAIN, t + 0.3);
  nextTime = t + 0.04;
  if (!timerId) {
    timerId = setInterval(scheduler, 60);
  }
}

export function startMusic() {
  wantPlaying = true;
  bindVisibility();
  resumeInternal();
  return true;
}

export function stopMusic() {
  wantPlaying = false;
  playing = false;
  removeUnlockListeners();
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  if (ctx && master) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), t);
    master.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
  }
  return false;
}

export function toggleMusic() {
  return wantPlaying ? stopMusic() : startMusic();
}
