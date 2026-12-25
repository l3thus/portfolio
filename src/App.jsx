import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Background from './components/Background';
import TopHud from './components/TopHud';
import ModeSelector from './components/ModeSelector';
import InspectorPanel from './components/InspectorPanel';
import AsciiOwl from './components/AsciiOwl';
import HintBar from './components/HintBar';
import SectionModal from './components/SectionModal';
import ContactModal from './components/ContactModal';
import Lightbox from './components/Lightbox';
import PixelConfetti from './components/PixelConfetti';
import SoftwareView from './components/SoftwareView';
import PhotographyView from './components/PhotographyView';
import GameJamView from './components/GameJamView';
import LoungeView from './components/LoungeView';
import { modes, profile } from './data/portfolioData';
import { useEasterEggs } from './hooks/useEasterEggs';
import { isSoundEnabled, playSound, setSoundEnabled } from './utils/soundEffects';
import { stopMusic, toggleMusic as toggleChiptuneMusic } from './utils/chiptuneMusic';

const CRT_KEY = 'portfolio:crt';

function loadCrt() {
  try {
    return localStorage.getItem(CRT_KEY) !== 'off';
  } catch {
    return true;
  }
}

// Mod id'si → bölüm bileşeni
const VIEWS = {
  software: SoftwareView,
  photography: PhotographyView,
  gamejam: GameJamView,
  lounge: LoungeView,
};

export default function App() {
  const [selected, setSelected] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null); // { images, index, dir }
  const [soundOn, setSoundOn] = useState(isSoundEnabled);
  const [musicOn, setMusicOn] = useState(false);
  const [crtOn, setCrtOn] = useState(loadCrt);
  const [eggsOpen, setEggsOpen] = useState(false);

  const cardRefs = useRef([]);
  const historyDepthRef = useRef(0);
  const suppressPopRef = useRef(0);

  // popstate içinde en güncel state'e erişmek için ref aynaları
  const stateRef = useRef({ lightbox, contactOpen, openIndex, eggsOpen });
  useEffect(() => {
    stateRef.current = { lightbox, contactOpen, openIndex, eggsOpen };
  }, [lightbox, contactOpen, openIndex, eggsOpen]);

  const { found, total, eggsList, toast, konamiActive, unlockEgg } = useEasterEggs();

  // Sayfa ilk yüklendiğinde kalmış hash varsa temizle; çıkışta müziği kapat
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    return () => {
      stopMusic();
    };
  }, []);

  const pushLayer = useCallback((hash) => {
    historyDepthRef.current += 1;
    window.history.pushState({ depth: historyDepthRef.current }, '', hash);
  }, []);

  const replaceLayer = useCallback((hash) => {
    window.history.replaceState({ depth: historyDepthRef.current }, '', hash);
  }, []);

  const popLayer = useCallback(() => {
    if (historyDepthRef.current > 0) {
      historyDepthRef.current -= 1;
      suppressPopRef.current += 1;
      window.history.back();
    }
  }, []);

  const select = useCallback(
    (i) => {
      if (selected === i) return;
      playSound('hover');
      setSelected(i);
    },
    [selected]
  );

  const openSection = useCallback(
    (i) => {
      const hash = `#${modes[i].id}`;
      if (stateRef.current.eggsOpen) {
        setEggsOpen(false);
        replaceLayer(hash);
      } else {
        pushLayer(hash);
      }
      setSelected(i);
      setOpenIndex(i);
      playSound('open');
    },
    [pushLayer, replaceLayer]
  );

  const closeSection = useCallback(() => {
    const prev = stateRef.current.openIndex;
    if (prev === null) return;
    playSound('back');
    setOpenIndex(null);
    popLayer();
    requestAnimationFrame(() => cardRefs.current[prev]?.focus({ preventScroll: true }));
  }, [popLayer]);

  const openLightbox = useCallback(
    (images, index) => {
      pushLayer('#foto');
      setLightbox({ images, index, dir: 0 });
      playSound('click');
    },
    [pushLayer]
  );

  const stepLightbox = useCallback((delta) => {
    playSound('hover');
    setLightbox((lb) => {
      if (!lb) return lb;
      const n = lb.images.length;
      return { ...lb, index: (lb.index + delta + n) % n, dir: delta };
    });
  }, []);

  const closeLightbox = useCallback(() => {
    if (!stateRef.current.lightbox) return;
    setLightbox(null);
    popLayer();
    playSound('back');
  }, [popLayer]);

  const toggleSound = useCallback(() => {
    setSoundOn(setSoundEnabled(!isSoundEnabled()));
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicOn(toggleChiptuneMusic());
  }, []);

  const toggleCrt = useCallback(() => {
    const next = !crtOn;
    setCrtOn(next);
    try {
      localStorage.setItem(CRT_KEY, next ? 'on' : 'off');
    } catch {
      /* gizli sekme vb. */
    }
    playSound('click');
  }, [crtOn]);

  const toggleEggs = useCallback(() => {
    const currentlyOpen = stateRef.current.eggsOpen;
    if (currentlyOpen) {
      setEggsOpen(false);
      popLayer();
      playSound('back');
    } else {
      pushLayer('#basarimlar');
      setEggsOpen(true);
      playSound('click');
    }
  }, [pushLayer, popLayer]);

  const openContact = useCallback(() => {
    if (stateRef.current.eggsOpen) {
      setEggsOpen(false);
      replaceLayer('#iletisim');
    } else {
      pushLayer('#iletisim');
    }
    setContactOpen(true);
    playSound('open');
  }, [pushLayer, replaceLayer]);

  const closeContact = useCallback(() => {
    if (!stateRef.current.contactOpen) return;
    setContactOpen(false);
    popLayer();
    playSound('back');
  }, [popLayer]);

  /* ---------------- Tarayıcı Geri Tuşu (History API) ---------------- */
  useEffect(() => {
    const onPopState = () => {
      if (suppressPopRef.current > 0) {
        suppressPopRef.current -= 1;
        return;
      }

      historyDepthRef.current = Math.max(0, historyDepthRef.current - 1);
      const curr = stateRef.current;

      if (curr.lightbox) {
        setLightbox(null);
        playSound('back');
        return;
      }
      if (curr.contactOpen) {
        setContactOpen(false);
        playSound('back');
        return;
      }
      if (curr.openIndex !== null) {
        const prev = curr.openIndex;
        setOpenIndex(null);
        playSound('back');
        requestAnimationFrame(() => cardRefs.current[prev]?.focus({ preventScroll: true }));
        return;
      }
      if (curr.eggsOpen) {
        setEggsOpen(false);
        playSound('back');
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  /* ---------------- Global klavye kontrolleri ----------------
   * Öncelik sırası: Lightbox → İletişim modalı → Açık bölüm → Başarımlar çekmecesi → Lobi */
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      if (lightbox) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowRight') stepLightbox(1);
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
        return;
      }
      if (contactOpen) {
        if (e.key === 'Escape') closeContact();
        return;
      }
      if (openIndex !== null) {
        if (e.key === 'Escape') closeSection();
        return;
      }
      if (eggsOpen && e.key === 'Escape') {
        setEggsOpen(false);
        popLayer();
        playSound('back');
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const delta = e.key === 'ArrowDown' ? 1 : -1;
        const next = (selected + delta + modes.length) % modes.length;
        select(next);
        if (document.activeElement?.dataset?.modeCard) {
          cardRefs.current[next]?.focus({ preventScroll: false });
        }
      } else if (e.key === 'Enter') {
        if (e.repeat) return;
        const t = e.target;
        const isOtherControl = Boolean(t.closest?.('button, a, input, textarea, select') && !t.closest?.('[data-mode-card]'));
        if (isOtherControl) return;
        e.preventDefault();
        e.stopPropagation();
        openSection(selected);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, contactOpen, openIndex, eggsOpen, selected, select, openSection, closeSection, closeContact, closeLightbox, stepLightbox, popLayer]);

  const overlayOpen = openIndex !== null || contactOpen || !!lightbox;
  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : '';
  }, [overlayOpen]);

  const mode = modes[selected];
  const openMode = openIndex !== null ? modes[openIndex] : null;
  const OpenView = openMode ? VIEWS[openMode.id] : null;
  const hintContext = lightbox ? 'lightbox' : openIndex !== null || contactOpen ? 'section' : 'lobby';

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden">
      <Background crtOn={crtOn} />

      <div className="flex min-h-0 flex-1 flex-col" inert={overlayOpen || undefined}>
        <TopHud
          soundOn={soundOn}
          onToggleSound={toggleSound}
          musicOn={musicOn}
          onToggleMusic={handleToggleMusic}
          crtOn={crtOn}
          onToggleCrt={toggleCrt}
          onContact={openContact}
        />

        <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-6 lg:overflow-hidden lg:py-5">
          <div className="mx-auto grid min-h-full max-w-[1120px] items-start gap-6 lg:h-full lg:grid-cols-[minmax(0,4.2fr)_minmax(0,5.8fr)] lg:items-center lg:gap-8">
            <section className="flex min-w-0 flex-col gap-3" aria-label="Bölüm seçimi">
              <p className="px-1 font-sans text-xs leading-relaxed text-mute sm:text-sm">
                {profile.role}. {profile.availability}.
              </p>
              <ModeSelector
                modes={modes}
                selected={selected}
                onSelect={select}
                onOpen={openSection}
                cardRefs={cardRefs}
              />
              <AsciiOwl
                konamiActive={konamiActive}
                isBestFriend={found.includes('owl')}
                onUnlockEgg={unlockEgg}
              />
            </section>

            <div className="hidden min-h-0 max-h-full lg:block">
              <InspectorPanel mode={mode} index={selected} onOpen={openSection} />
            </div>
          </div>
        </main>

        <HintBar
          context={hintContext}
          eggsFound={found}
          eggsTotal={total}
          eggsList={eggsList}
          eggsOpen={eggsOpen}
          onToggleEggs={toggleEggs}
          musicOn={musicOn}
          onToggleMusic={handleToggleMusic}
        />
      </div>

      <AnimatePresence>
        {openMode && (
          <SectionModal key={openMode.id} mode={openMode} onClose={closeSection}>
            <OpenView
              onOpenLightbox={openLightbox}
              onUnlockEgg={unlockEgg}
              eggsFound={found.length}
              eggsTotal={total}
            />
          </SectionModal>
        )}
      </AnimatePresence>

      <AnimatePresence>{contactOpen && <ContactModal onClose={closeContact} />}</AnimatePresence>

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            images={lightbox.images}
            index={lightbox.index}
            dir={lightbox.dir}
            onClose={closeLightbox}
            onPrev={() => stepLightbox(-1)}
            onNext={() => stepLightbox(1)}
          />
        )}
      </AnimatePresence>

      <PixelConfetti konamiActive={konamiActive} toast={toast} />
    </div>
  );
}
