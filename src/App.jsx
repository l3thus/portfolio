import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Background from './components/Background';
import DesktopDock from './components/DesktopDock';
import TopHud from './components/TopHud';
import ModeSelector from './components/ModeSelector';
import InspectorPanel from './components/InspectorPanel';
import HintBar from './components/HintBar';
import PixelCat from './components/PixelCat';
import SectionModal from './components/SectionModal';
import ContactModal from './components/ContactModal';
import Lightbox from './components/Lightbox';
import SoftwareView from './components/SoftwareView';
import PhotographyView from './components/PhotographyView';
import GameJamView from './components/GameJamView';
import LoungeView from './components/LoungeView';
import { modes, profile, lounge } from './data/portfolioData';
import { isSoundEnabled, playSound, setSoundEnabled } from './utils/soundEffects';

// Mod id'si → bölüm bileşeni
const VIEWS = {
  software: SoftwareView,
  photography: PhotographyView,
  gamejam: GameJamView,
  lounge: LoungeView,
};

function initials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function App() {
  const [selected, setSelected] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null); // { images, index, dir }
  const [soundOn, setSoundOn] = useState(isSoundEnabled);
  const [crtOn, setCrtOn] = useState(true);
  const [catSpot, setCatSpot] = useState('player'); // 'player' | 'inspector'
  const cardRefs = useRef([]);

  const select = useCallback(
    (i) => {
      if (selected === i) return;
      playSound('hover');
      setSelected(i);
    },
    [selected]
  );

  const openSection = useCallback((i) => {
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
    setCrtOn((v) => !v);
    playSound('click');
  }, []);

  const handlePetCat = useCallback((mood) => {
    if (mood === 'awake') {
      setCatSpot((spot) => (spot === 'player' ? 'inspector' : 'player'));
    }
  }, []);

  const openContact = useCallback(() => {
    setContactOpen(true);
    playSound('open');
  }, []);

  const closeContact = useCallback(() => {
    setContactOpen(false);
    playSound('back');
  }, []);

  /* ---------------- Global klavye kontrolleri ----------------
   * Öncelik sırası: Lightbox → İletişim modalı → Açık bölüm → Lobi */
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

      // Lobi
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
  }, [lightbox, contactOpen, openIndex, selected, select, openSection, closeSection, closeContact, closeLightbox, stepLightbox]);

  const overlayOpen = openIndex !== null || contactOpen || !!lightbox;
  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : '';
  }, [overlayOpen]);

  const mode = modes[selected];
  const openMode = openIndex !== null ? modes[openIndex] : null;
  const OpenView = openMode ? VIEWS[openMode.id] : null;
  const hintContext = lightbox ? 'lightbox' : openIndex !== null || contactOpen ? 'section' : 'lobby';
  const activeTaskLabel = openMode ? openMode.title : 'Burak’s Room';

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden">
      <Background crtOn={crtOn} />

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row" inert={overlayOpen || undefined}>
        {/* Sol masaüstü simge çubuğu (mobilde üst şerit) */}
        <DesktopDock modes={modes} openIndex={openIndex} onHome={closeSection} onOpen={openSection} />

        {/* Sağ ana masaüstü alanı */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <TopHud activeModeId={openMode?.id} soundOn={soundOn} onToggleSound={toggleSound} onContact={openContact} />

          <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 pb-3 pt-6 sm:px-5 lg:overflow-hidden lg:pb-3 lg:pt-5 [@media(min-height:820px)]:pb-5 [@media(min-height:820px)]:pt-7">
            <div className="mx-auto grid h-full max-w-[1340px] gap-4 lg:grid-cols-[minmax(0,4.6fr)_minmax(0,7.4fr)] lg:gap-5 [@media(min-height:820px)]:gap-6">
              {/* Sol sütun: PLAYER 1 mini penceresi + Mod Seçimi penceresi */}
              <section
                className="flex min-h-0 min-w-0 flex-col gap-3 lg:justify-center lg:overflow-y-auto lg:overflow-x-hidden [@media(min-height:820px)]:gap-4"
                aria-label="Oyuncu kartı ve mod seçimi"
              >
                {/* PLAYER 1 mini kartı */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="pwin relative shrink-0"
                >
                  {catSpot === 'player' && (
                    <div className="absolute -top-[27px] right-6 z-20 hidden sm:block">
                      <PixelCat onPet={handlePetCat} />
                    </div>
                  )}
                  <div className="pwin-bar py-1">
                    <span className="pwin-title text-[12px]">
                      <span className="inline-block size-2 bg-magenta" aria-hidden="true" />
                      PLAYER 1
                    </span>
                    <span className="font-mono text-[10px] text-gold">@{profile.gamertag}</span>
                  </div>
                  <div className="flex items-center gap-3 p-2.5 sm:p-3 [@media(min-height:820px)]:p-3.5">
                    <div className="grid size-11 shrink-0 place-items-center overflow-hidden border-2 border-pxshadow bg-gradient-to-br from-neon to-magenta font-display text-sm font-bold text-white shadow-[2px_2px_0_#070410] [@media(min-height:820px)]:size-14 [@media(min-height:820px)]:text-base">
                      {profile.avatar ? (
                        <img src={profile.avatar} alt={profile.name} className="h-full w-full object-cover" />
                      ) : (
                        initials(profile.name)
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-bold text-ink [@media(min-height:820px)]:text-base">
                        {profile.role}
                      </p>
                      <p className="truncate font-sans text-xs text-mute">
                        mood: <span className="text-ink/85">{profile.mood}</span>
                      </p>
                      <p className="mt-1 hidden truncate font-mono text-[10px] text-ice/90 [@media(min-height:820px)]:block">
                        equipped: {lounge.equipped.slice(0, 2).map((e) => e.item).join(' · ')}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <ModeSelector modes={modes} selected={selected} onSelect={select} onOpen={openSection} cardRefs={cardRefs} />
              </section>

              {/* Sağ sütun: Inspector penceresi (masaüstü) */}
              <div className="hidden min-h-0 lg:block">
                <motion.div
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="h-full"
                >
                  <InspectorPanel
                    mode={mode}
                    index={selected}
                    total={modes.length}
                    onOpen={openSection}
                    showCat={catSpot === 'inspector'}
                    onPetCat={handlePetCat}
                  />
                </motion.div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Kalıcı retro görev çubuğu */}
      <div inert={overlayOpen || undefined}>
        <HintBar
          context={hintContext}
          activeLabel={activeTaskLabel}
          crtOn={crtOn}
          onToggleCrt={toggleCrt}
          onHome={closeSection}
        />
      </div>

      {/* Katmanlar */}
      <AnimatePresence>
        {openMode && (
          <SectionModal key={openMode.id} mode={openMode} onClose={closeSection}>
            <OpenView onOpenLightbox={openLightbox} />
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
    </div>
  );
}
