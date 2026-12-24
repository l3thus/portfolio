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
  const [crtOn, setCrtOn] = useState(loadCrt);
  const [eggsOpen, setEggsOpen] = useState(false);
  const cardRefs = useRef([]);

  const { found, total, eggsList, toast, konamiActive, unlockEgg } = useEasterEggs();

  const select = useCallback(
    (i) => {
      if (selected === i) return;
      playSound('hover');
      setSelected(i);
    },
    [selected]
  );

  const openSection = useCallback((i) => {
    setEggsOpen(false);
    setSelected(i);
    setOpenIndex(i);
    playSound('open');
  }, []);

  const closeSection = useCallback(() => {
    const prev = openIndex;
    if (prev === null) return;
    playSound('back');
    setOpenIndex(null);
    requestAnimationFrame(() => cardRefs.current[prev]?.focus({ preventScroll: true }));
  }, [openIndex]);

  const openLightbox = useCallback((images, index) => {
    setLightbox({ images, index, dir: 0 });
    playSound('click');
  }, []);

  const stepLightbox = useCallback((delta) => {
    playSound('hover');
    setLightbox((lb) => {
      if (!lb) return lb;
      const n = lb.images.length;
      return { ...lb, index: (lb.index + delta + n) % n, dir: delta };
    });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    playSound('back');
  }, []);

  const toggleSound = useCallback(() => {
    setSoundOn(setSoundEnabled(!isSoundEnabled()));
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
    setEggsOpen((o) => !o);
    playSound('click');
  }, []);

  const openContact = useCallback(() => {
    setEggsOpen(false);
    setContactOpen(true);
    playSound('open');
  }, []);

  const closeContact = useCallback(() => {
    setContactOpen(false);
    playSound('back');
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
  }, [lightbox, contactOpen, openIndex, eggsOpen, selected, select, openSection, closeSection, closeContact, closeLightbox, stepLightbox]);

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
