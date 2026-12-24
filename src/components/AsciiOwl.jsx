import { useEffect, useRef, useState } from 'react';
import { owlCompanion } from '../data/portfolioData';
import { icons } from '../utils/icons';
import { playSound } from '../utils/soundEffects';

const { Heart, Apple, Crown, Sparkles, Moon } = icons;

const STORAGE_KEY = 'portfolio:owl';
const TOTAL_SEGMENTS = 8;

const OWL_ART = {
  idle: '  ,___,  \n ( O,O ) \n /)   (\\ \n  "   "  ',
  blink: '  ,___,  \n ( -,- ) \n /)   (\\ \n  "   "  ',
  happy: '  ,___,  \n \\(^,^)/ \n  )   (  \n  "   "  ',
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
    if (!raw) return { hunger: 70, pets: 0, feeds: 0 };
    const parsed = JSON.parse(raw);
    const savedAt = typeof parsed.savedAt === 'number' ? parsed.savedAt : Date.now();
    const minutesPassed = Math.max(0, (Date.now() - savedAt) / 60000);
    const decay = Math.min(35, Math.floor(minutesPassed / 12) * 5);
    const baseHunger = typeof parsed.hunger === 'number' ? parsed.hunger : 70;
    return {
      hunger: Math.max(20, Math.min(100, baseHunger - decay)),
      pets: Math.max(0, Number(parsed.pets) || 0),
      feeds: Math.max(0, Number(parsed.feeds) || 0),
    };
  } catch {
    return { hunger: 70, pets: 0, feeds: 0 };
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
 * Lobide yaşayan, sevilebilir ve beslenebilir küçük ASCII baykuş maskotu.
 */
export default function AsciiOwl({ konamiActive = false, isBestFriend = false, onUnlockEgg }) {
  const [stats, setStats] = useState(loadOwlState);
  const [mood, setMood] = useState('idle'); // 'idle' | 'blink' | 'happy' | 'eating' | 'sleepy'
  const [frame, setFrame] = useState(0);
  const [message, setMessage] = useState('Huu! Beni sev veya besle.');
  const [particles, setParticles] = useState([]);

  const moodTimerRef = useRef(null);
  const sleepTimerRef = useRef(null);
  const petIdxRef = useRef(0);
  const feedIdxRef = useRef(0);
  const particleIdRef = useRef(0);

  const scheduleSleep = () => {
    if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    sleepTimerRef.current = setTimeout(() => {
      setMood('sleepy');
      setMessage(owlCompanion.sleepMessage);
    }, 45000);
  };

  // İlk uyku zamanlayıcısı ve temizlik
  useEffect(() => {
    scheduleSleep();
    return () => {
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    };
  }, []);

  // Idle göz kırpma
  useEffect(() => {
    if (mood !== 'idle' || konamiActive) return;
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
  }, [mood, konamiActive]);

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
    const nextStats = { ...stats, pets: stats.pets + 1 };
    setStats(nextStats);
    saveOwlState(nextStats);

    const msgs = owlCompanion.petMessages;
    setMessage(msgs[petIdxRef.current % msgs.length]);
    petIdxRef.current += 1;

    setMood('happy');
    spawnParticle('heart');
    playSound('hoot');

    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    moodTimerRef.current = setTimeout(() => setMood('idle'), 1600);
    scheduleSleep();
    checkUnlock(nextStats);
  };

  const handleFeed = () => {
    if (stats.hunger >= 100) {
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
      ...stats,
      hunger: Math.min(100, stats.hunger + 20),
      feeds: stats.feeds + 1,
    };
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

  const activeArt = konamiActive
    ? OWL_ART.party[frame]
    : mood === 'eating'
      ? OWL_ART.eating[frame]
      : mood === 'sleepy'
        ? OWL_ART.sleepy[frame]
        : OWL_ART[mood] || OWL_ART.idle;

  const filledSegments = Math.round((stats.hunger / 100) * TOTAL_SEGMENTS);
  const meterColor =
    stats.hunger >= 60 ? 'bg-mint' : stats.hunger >= 30 ? 'bg-gold' : 'bg-rose';
  const displayMessage = konamiActive ? owlCompanion.partyMessage : message;

  return (
    <aside
      className="console-panel flex items-center gap-3 px-3 py-2.5"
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
          className={`block border border-border/80 bg-deep px-2 py-1.5 text-left outline-none transition-colors hover:border-neon-ink/70 ${
            konamiActive || mood === 'happy' ? 'text-gold' : mood === 'eating' ? 'text-mint' : 'text-neon-ink'
          }`}
        >
          <pre
            className={`font-mono text-[12px] leading-[1.15] whitespace-pre select-none ${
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

      {/* Sağ panel: isim, replik, tokluk ve butonlar */}
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="truncate font-display text-xs font-bold text-ink">
              {owlCompanion.name}
            </span>
            {isBestFriend && (
              <Crown size={13} className="text-gold" title="Baykuş Dostu açıldı" />
            )}
            {mood === 'sleepy' && !konamiActive && (
              <Moon size={12} className="text-mute" title="Uyuyor" />
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-mute tabular-nums">
            <span className="inline-flex items-center gap-1" title="Sevilme sayısı">
              <Heart size={11} className="text-rose" />
              {stats.pets}
            </span>
            <span className="inline-flex items-center gap-1" title="Beslenme sayısı">
              <Apple size={11} className="text-mint" />
              {stats.feeds}
            </span>
          </div>
        </div>

        <p
          id="owl-message"
          className={`truncate font-mono text-[11px] ${
            konamiActive ? 'text-gold' : mood === 'happy' || mood === 'eating' ? 'text-ice' : 'text-mute'
          }`}
          aria-live="polite"
        >
          {displayMessage}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex min-w-[78px] flex-1 items-center gap-1.5"
            title={`Tokluk: %${stats.hunger}`}
          >
            <div
              id="owl-hunger-bar"
              className="grid flex-1 grid-cols-8 gap-0.5"
              role="meter"
              aria-label="Tokluk"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={stats.hunger}
            >
              {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2 ${
                    i < filledSegments
                      ? `${meterColor} shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]`
                      : 'border border-border/70 bg-deep'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] tabular-nums text-mute">
              {stats.hunger}%
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              id="owl-pet"
              type="button"
              onClick={handlePet}
              className="btn-quiet gap-1 px-2 py-1 text-[11px]"
            >
              <Heart size={12} className="text-rose" />
              <span>Sev</span>
            </button>
            <button
              id="owl-feed"
              type="button"
              onClick={handleFeed}
              className="btn-quiet gap-1 px-2 py-1 text-[11px]"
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
