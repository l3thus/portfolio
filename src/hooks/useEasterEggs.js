import { useCallback, useEffect, useRef, useState } from 'react';
import { owlCompanion } from '../data/portfolioData';
import { playSound } from '../utils/soundEffects';

const STORAGE_KEY = 'portfolio:eggs';

export const EASTER_EGGS = [
  { id: 'owl', title: 'Baykuş Dostu', hint: 'Lobi baykuşunu sev ve besle' },
  { id: 'camera', title: 'Şipşak Fotoğrafçı', hint: 'Fotoğrafçılık sekmesindeki mini kamerayla poz çek' },
  { id: 'konami', title: '+30 Can (Konami)', hint: 'Klasik konsol şifresini gir (↑↑↓↓←→←→BA)' },
];

const KONAMI_SEQ = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

function loadFoundEggs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(EASTER_EGGS.map((e) => e.id));
    return parsed.filter((id) => validIds.has(id));
  } catch {
    return [];
  }
}

function saveFoundEggs(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* gizli sekme vb. */
  }
}

/**
 * Sitedeki gizli easter egg'leri ve Konami kodunu yönetir.
 * Yan etkiler setState updater fonksiyonları dışında tutulur.
 */
export function useEasterEggs() {
  const [found, setFound] = useState(loadFoundEggs);
  const [toast, setToast] = useState(null);
  const [konamiActive, setKonamiActive] = useState(false);

  const foundRef = useRef(found);
  const toastTimerRef = useRef(null);
  const konamiTimerRef = useRef(null);
  const seqRef = useRef([]);

  useEffect(() => {
    foundRef.current = found;
  }, [found]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (konamiTimerRef.current) clearTimeout(konamiTimerRef.current);
    };
  }, []);

  const showToast = useCallback((id, title, subtitle) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id, title, subtitle });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3600);
  }, []);

  const triggerKonamiBurst = useCallback(() => {
    if (konamiTimerRef.current) clearTimeout(konamiTimerRef.current);
    setKonamiActive(true);
    konamiTimerRef.current = setTimeout(() => {
      setKonamiActive(false);
    }, 5000);
  }, []);

  const unlockEgg = useCallback(
    (id, customSubtitle) => {
      const meta = EASTER_EGGS.find((e) => e.id === id);
      if (!meta) return false;
      if (foundRef.current.includes(id)) return false;

      const next = [...foundRef.current, id];
      foundRef.current = next;
      setFound(next);
      saveFoundEggs(next);
      playSound(id === 'konami' ? 'konami' : 'unlock');
      showToast(id, `Gizli Başarım: ${meta.title}`, customSubtitle || meta.hint);
      return true;
    },
    [showToast]
  );

  // Pasif Konami kodu dinleyicisi (preventDefault çağırmaz, mevcut kontrolleri bozmaz)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const next = [...seqRef.current, key].slice(-KONAMI_SEQ.length);
      seqRef.current = next;

      if (next.length === KONAMI_SEQ.length && next.every((k, i) => k === KONAMI_SEQ[i])) {
        seqRef.current = [];
        triggerKonamiBurst();
        const unlocked = unlockEgg('konami', `+30 CAN! ${owlCompanion.name} dans ediyor!`);
        if (!unlocked) {
          playSound('konami');
          showToast('konami-replay', '+30 CAN! Konami Kodu aktif!', `${owlCompanion.name} kutlama modunda.`);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerKonamiBurst, unlockEgg, showToast]);

  return {
    found,
    total: EASTER_EGGS.length,
    eggsList: EASTER_EGGS,
    toast,
    konamiActive,
    unlockEgg,
  };
}
