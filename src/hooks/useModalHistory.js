import { useCallback, useEffect, useRef } from 'react';

/**
 * Açılan modal / bölüm / lightbox katmanlarını tarayıcı geçmişiyle senkronize eder.
 * Böylece mobil veya masaüstünde tarayıcı Geri tuşu siteden çıkmak yerine
 * yalnızca en üstteki açık pencereyi kapatır.
 */
export function useModalHistory(onBack) {
  const depthRef = useRef(0);
  const suppressRef = useRef(0);
  const onBackRef = useRef(onBack);

  useEffect(() => {
    onBackRef.current = onBack;
  }, [onBack]);

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const onPopState = () => {
      if (suppressRef.current > 0) {
        suppressRef.current -= 1;
        return;
      }
      depthRef.current = Math.max(0, depthRef.current - 1);
      onBackRef.current();
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const pushLayer = useCallback((hash) => {
    depthRef.current += 1;
    window.history.pushState({ depth: depthRef.current }, '', hash);
  }, []);

  const replaceLayer = useCallback((hash) => {
    window.history.replaceState({ depth: depthRef.current }, '', hash);
  }, []);

  const popLayer = useCallback(() => {
    if (depthRef.current > 0) {
      depthRef.current -= 1;
      suppressRef.current += 1;
      window.history.back();
    }
  }, []);

  return { pushLayer, replaceLayer, popLayer };
}
