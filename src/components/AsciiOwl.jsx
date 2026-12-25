import { useEffect, useRef, useState } from 'react';
import { owlCompanion } from '../data/portfolioData';
import { icons } from '../utils/icons';
import { playSound } from '../utils/soundEffects';

const { Heart, Apple, Crown, Sparkles, Moon } = icons;

const STORAGE_KEY = 'portfolio:owl';
const TOTAL_SEGMENTS = 5;

const OWL_ART = {
  idle: '  ,___,  \n ( O,O ) \n /)   (\\ \n  "   "  ',
  blink: '  ,___,  \n ( -,- ) \n /)   (\\ \n  "   "  ',
  happy: '  ,___,  \n \\(^,^)/ \n  )   (  \n  "   "  ',
  hungry: '  ,___,  \n ( ;,; ) \n /)   (\\ \n  "   "  ',
  lonely: '  ,___,  \n ( ._. ) \n /)   (\\ \n  "   "  ',
  eating: [
    '  ,___,  \n ( o,O ) \n /) * (\\ \n  "   "  ',
    '  ,___,  \n ( ^,^ ) \n /) . (\\ \n  "   "  ',
  ],
  sleepy: [
    '  ,___,  \n ( -,- )z\n /)   (\\ \n  "   "  ',
    '  ,___,  \n ( -,- )Z\n /)   (\\ \n  "   "  ',
  ],
  party: [
    '  ,___,  \n \\(O,O)/ \n  )   (  \n  "   "  ',
    '  ,___,  \n ( o,o ) \n /)   (\\ \n  "   "  ',
  ],
};

function loadOwlState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { hunger: 70, affection: 65, pets: 0, feeds: 0 };
    const parsed = JSON.parse(raw);
    const savedAt = typeof parsed.savedAt === 'number' ? parsed.savedAt : Date.now();
    const minutesPassed = Math.max(0, (Date.now() - savedAt) / 60000);
    const hungerDecay = Math.min(45, Math.floor(minutesPassed / 8) * 5);
    const affectionDecay = Math.min(40, Math.floor(minutesPassed / 12) * 4);
    const baseHunger = typeof parsed.hunger === 'number' ? parsed.hunger : 70;
    const baseAffection = typeof parsed.affection === 'number' ? parsed.affection : 65;
    return {
      hunger: Math.max(15, Math.min(100, baseHunger - hungerDecay)),
      affection: Math.max(15, Math.min(100, baseAffection - affectionDecay)),
      pets: Math.max(0, Number(parsed.pets) || 0),
      feeds: Math.max(0, Number(parsed.feeds) || 0),
    };
  } catch {
    return { hunger: 70, affection: 65, pets: 0, feeds: 0 };
  }
}

function saveOwlState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, savedAt: Date.now() }));
  } catch {
    /* gizli sekme vb. */
  }
}

/**
 * Lobide yaşayan, zamanla acıkan ve ilgi isteyen ASCII baykuş maskotu.
 */
export default function AsciiOwl({ konamiActive = false, isBestFriend = false, onUnlockEgg }) {
  const [stats, setStats] = useState(loadOwlState);
  const [mood, setMood] = useState('idle'); // 'idle' | 'blink' | 'happy' | 'eating' | 'sleepy'
  const [frame, setFrame] = useState(0);
  const [message, setMessage] = useState(() => {
    const initial = loadOwlState();
    if (initial.hunger <= 30) return owlCompanion.hungryMessage;
    if (initial.affection <= 30) return owlCompanion.lonelyMessage;
    return 'Huu! Beni sev veya besle.';
  });
  const [particles, setParticles] = useState([]);

  const moodTimerRef = useRef(null);
  const sleepTimerRef = useRef(null);
  const petIdxRef = useRef(0);
  const feedIdxRef = useRef(0);
  const particleIdRef = useRef(0);
  const statsRef = useRef(stats);
  const moodRef = useRef(mood);

  useEffect(() => {
    statsRef.current = stats;
  }, [stats]);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  const scheduleSleep = () => {
    if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    sleepTimerRef.current = setTimeout(() => {
      const s = statsRef.current;
      // Aç veya ilgi bekliyorsa uyumasın, bakım istesin
      if (s.hunger > 30 && s.affection > 30) {
        setMood('sleepy');
        setMessage(owlCompanion.sleepMessage);
      }
    }, 60000);
  };

  // İlk uyku zamanlayıcısı ve temizlik
  useEffect(() => {
    scheduleSleep();
    return () => {
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    };
  }, []);

  // Gerçek zamanlı canlılık: 20 saniyede bir hafif acıkma ve ilgi ihtiyacı
  useEffect(() => {
    const interval = setInterval(() => {
      if (konamiActive) return;
      const curr = statsRef.current;
      const next = {
        ...curr,
        hunger: Math.max(10, curr.hunger - 3),
        affection: Math.max(10, curr.affection - 2),
      };
      statsRef.current = next;
      setStats(next);
      saveOwlState(next);

      if (moodRef.current === 'happy' || moodRef.current === 'eating') return;

      if (next.hunger <= 30) {
        if (moodRef.current === 'sleepy') setMood('idle');
        setMessage(owlCompanion.hungryMessage);
      } else if (next.affection <= 30) {
        if (moodRef.current === 'sleepy') setMood('idle');
        setMessage(owlCompanion.lonelyMessage);
      }
    }, 20000);
    return () => clearInterval(interval);
  }, [konamiActive]);

  // Idle göz kırpma
  useEffect(() => {
    if (mood !== 'idle' || konamiActive || stats.hunger <= 30 || stats.affection <= 30) return;
    let blinkTimeout;
    const interval = setInterval(() => {
      setMood('blink');
      blinkTimeout = setTimeout(() => {
        setMood((curr) => (curr === 'blink' ? 'idle' : curr));
      }, 180);
    }, 3800);
    return () => {
      clearInterval(interval);
      if (blinkTimeout) clearTimeout(blinkTimeout);
    };
  }, [mood, konamiActive, stats.hunger, stats.affection]);

  // Hareketli durumlar (yemek / uyku / parti) için kare geçişi
  useEffect(() => {
    if (!konamiActive && mood !== 'eating' && mood !== 'sleepy') return;
    const speed = konamiActive ? 260 : mood === 'eating' ? 220 : 900;
    const interval = setInterval(() => {
      setFrame((f) => (f + 1) % 2);
    }, speed);
    return () => clearInterval(interval);
  }, [mood, konamiActive]);

  const spawnParticle = (kind) => {
    particleIdRef.current += 1;
    const id = particleIdRef.current;
    const offset = ((id * 23) % 34) - 17;
    setParticles((prev) => [...prev.slice(-3), { id, kind, offset }]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 900);
  };

  const checkUnlock = (nextStats) => {
    if ((nextStats.pets >= 1 && nextStats.feeds >= 1) || nextStats.pets + nextStats.feeds >= 3) {
      onUnlockEgg?.('owl', `${owlCompanion.name} seni çok sevdi!`);
    }
  };

  const handlePet = () => {
    const curr = statsRef.current;
    const wasFullLove = curr.affection >= 100;
    const nextStats = {
      ...curr,
      affection: Math.min(100, curr.affection + 18),
      pets: curr.pets + 1,
    };
    statsRef.current = nextStats;
    setStats(nextStats);
    saveOwlState(nextStats);

    if (wasFullLove) {
      setMessage(owlCompanion.lovedMessage);
    } else {
      const msgs = owlCompanion.petMessages;
      setMessage(msgs[petIdxRef.current % msgs.length]);
      petIdxRef.current += 1;
    }

    setMood('happy');
    spawnParticle('heart');
    playSound('hoot');

    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    moodTimerRef.current = setTimeout(() => setMood('idle'), 1600);
    scheduleSleep();
    checkUnlock(nextStats);
  };

  const handleFeed = () => {
    const curr = statsRef.current;
    if (curr.hunger >= 100) {
      setMessage(owlCompanion.fullMessage);
      setMood('happy');
      spawnParticle('sparkle');
      playSound('hoot');
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      moodTimerRef.current = setTimeout(() => setMood('idle'), 1400);
      scheduleSleep();
      return;
    }

    const nextStats = {
      ...curr,
      hunger: Math.min(100, curr.hunger + 22),
      affection: Math.min(100, curr.affection + 5),
      feeds: curr.feeds + 1,
    };
    statsRef.current = nextStats;
    setStats(nextStats);
    saveOwlState(nextStats);

    const msgs = owlCompanion.feedMessages;
    setMessage(msgs[feedIdxRef.current % msgs.length]);
    feedIdxRef.current += 1;

    setFrame(0);
    setMood('eating');
    spawnParticle('nom');
    playSound('feed');

    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    moodTimerRef.current = setTimeout(() => setMood('idle'), 1500);
    scheduleSleep();
    checkUnlock(nextStats);
  };

  const isHungry = stats.hunger <= 30;
  const isLonely = stats.affection <= 30;

  const activeArt = konamiActive
    ? OWL_ART.party[frame]
    : mood === 'eating'
      ? OWL_ART.eating[frame]
      : mood === 'happy'
        ? OWL_ART.happy
        : mood === 'sleepy'
          ? OWL_ART.sleepy[frame]
          : isHungry
            ? OWL_ART.hungry
            : isLonely
              ? OWL_ART.lonely
              : OWL_ART[mood] || OWL_ART.idle;

  const hungerSegments = Math.round((stats.hunger / 100) * TOTAL_SEGMENTS);
  const loveSegments = Math.round((stats.affection / 100) * TOTAL_SEGMENTS);

  const hungerColor =
    stats.hunger >= 60 ? 'bg-mint' : stats.hunger >= 31 ? 'bg-gold' : 'bg-rose';
  const loveColor =
    stats.affection >= 60 ? 'bg-rose' : stats.affection >= 31 ? 'bg-gold' : 'bg-mute';

  const displayMessage = konamiActive ? owlCompanion.partyMessage : message;

  return (
    <aside
      className="console-panel flex items-center gap-3 px-3 py-2"
      aria-label={`${owlCompanion.name} — ${owlCompanion.subtitle}`}
    >
      {/* Sol sahne: tıklanabilir ASCII baykuş */}
      <div className="relative shrink-0">
        <button
          id="owl-sprite"
          type="button"
          onClick={handlePet}
          title={`${owlCompanion.name}'i sev`}
          aria-label={`${owlCompanion.name}'i sev`}
          className={`block border border-border/80 bg-deep px-2 py-1 text-left outline-none transition-colors hover:border-neon-ink/70 ${
            konamiActive || mood === 'happy'
              ? 'text-gold'
              : mood === 'eating'
                ? 'text-mint'
                : isHungry
                  ? 'text-gold'
                  : isLonely
                    ? 'text-rose'
                    : 'text-neon-ink'
          }`}
        >
          <pre
            className={`font-mono text-[12px] leading-[1.12] whitespace-pre select-none ${
              konamiActive || mood === 'happy' ? 'animate-pixel-hop' : ''
            }`}
          >
            {activeArt}
          </pre>
        </button>

        {/* Uçuşan kalp / kırıntı efektleri */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-1 h-0">
          {particles.map((p) => (
            <span
              key={p.id}
              className="animate-float-up absolute top-0 left-1/2 flex items-center font-mono text-[11px] font-semibold"
              style={{ marginLeft: `${p.offset}px` }}
            >
              {p.kind === 'heart' ? (
                <Heart size={13} className="text-rose" />
              ) : p.kind === 'sparkle' ? (
                <Sparkles size={13} className="text-gold" />
              ) : (
                <span className="text-mint">nom!</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Sağ panel: isim, ihtiyaç durumu, replik, iki mini bar ve butonlar */}
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="truncate font-display text-xs font-bold text-ink">
              {owlCompanion.name}
            </span>
            {isBestFriend && (
              <Crown size={12} className="text-gold" title="Baykuş Dostu açıldı" />
            )}
            {isHungry && !konamiActive && (
              <span className="animate-pixel-blink border border-gold/60 bg-deep px-1 font-mono text-[11px] leading-tight text-gold">
                Aç!
              </span>
            )}
            {!isHungry && isLonely && !konamiActive && (
              <span className="animate-pixel-blink border border-rose/60 bg-deep px-1 font-mono text-[11px] leading-tight text-rose">
                İlgi!
              </span>
            )}
            {mood === 'sleepy' && !konamiActive && !isHungry && !isLonely && (
              <Moon size={11} className="text-mute" title="Uyuyor" />
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-mute tabular-nums">
            <span className="inline-flex items-center gap-0.5" title="Sevilme sayısı">
              <Heart size={11} className="text-rose" />
              {stats.pets}
            </span>
            <span className="inline-flex items-center gap-0.5" title="Beslenme sayısı">
              <Apple size={11} className="text-mint" />
              {stats.feeds}
            </span>
          </div>
        </div>

        <p
          id="owl-message"
          className={`truncate font-mono text-[11px] ${
            konamiActive || isHungry
              ? 'text-gold'
              : isLonely
                ? 'text-rose'
                : mood === 'happy' || mood === 'eating'
                  ? 'text-ice'
                  : 'text-mute'
          }`}
          aria-live="polite"
        >
          {displayMessage}
        </p>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          {/* Çift mini bar: Tokluk & Sevgi */}
          <div className="flex min-w-[130px] flex-1 flex-col gap-1">
            <div className="flex items-center gap-1.5" title={`Tokluk: %${stats.hunger}`}>
              <Apple size={11} className="shrink-0 text-mint" />
              <div
                id="owl-hunger-bar"
                className="grid flex-1 grid-cols-5 gap-0.5"
                role="meter"
                aria-label="Tokluk"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={stats.hunger}
              >
                {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 ${
                      i < hungerSegments
                        ? `${hungerColor} shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]`
                        : 'border border-border/70 bg-deep'
                    }`}
                  />
                ))}
              </div>
              <span className="w-7 text-right font-mono text-[11px] leading-none tabular-nums text-mute">
                {stats.hunger}%
              </span>
            </div>

            <div className="flex items-center gap-1.5" title={`Sevgi: %${stats.affection}`}>
              <Heart size={11} className="shrink-0 text-rose" />
              <div
                id="owl-affection-bar"
                className="grid flex-1 grid-cols-5 gap-0.5"
                role="meter"
                aria-label="Sevgi"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={stats.affection}
              >
                {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 ${
                      i < loveSegments
                        ? `${loveColor} shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]`
                        : 'border border-border/70 bg-deep'
                    }`}
                  />
                ))}
              </div>
              <span className="w-7 text-right font-mono text-[11px] leading-none tabular-nums text-mute">
                {stats.affection}%
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              id="owl-pet"
              type="button"
              onClick={handlePet}
              className={`btn-quiet gap-1 px-2 py-1 text-[11px] ${
                isLonely ? 'border-rose/80 text-rose' : ''
              }`}
            >
              <Heart size={12} className="text-rose" />
              <span>Sev</span>
            </button>
            <button
              id="owl-feed"
              type="button"
              onClick={handleFeed}
              className={`btn-quiet gap-1 px-2 py-1 text-[11px] ${
                isHungry ? 'border-gold/80 text-gold' : ''
              }`}
            >
              <Apple size={12} className="text-mint" />
              <span>Besle</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
