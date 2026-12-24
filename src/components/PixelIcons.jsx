/* El yapımı 16×16 piksel SVG ikonlar (shapeRendering="crispEdges").
 * Masaüstü dock'unda ve retro OS pencere başlık çubuklarında kullanılır. */

export function PixelHomeIcon({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* gölge & çatı */}
      <rect x="7" y="1" width="2" height="1" fill="#0d081c" />
      <rect x="5" y="2" width="6" height="1" fill="#0d081c" />
      <rect x="3" y="3" width="10" height="2" fill="#0d081c" />
      <rect x="1" y="5" width="14" height="3" fill="#0d081c" />
      <rect x="2" y="8" width="12" height="7" fill="#0d081c" />
      {/* çatı dolgu */}
      <rect x="7" y="2" width="2" height="1" fill="#e879f9" />
      <rect x="5" y="3" width="6" height="1" fill="#e879f9" />
      <rect x="4" y="4" width="8" height="1" fill="#c084fc" />
      <rect x="2" y="5" width="12" height="1" fill="#a855f7" />
      <rect x="2" y="6" width="12" height="1" fill="#7e22ce" />
      {/* duvar */}
      <rect x="3" y="7" width="10" height="7" fill="#f6f1e7" />
      <rect x="3" y="7" width="10" height="1" fill="#d8cce8" />
      <rect x="12" y="7" width="1" height="7" fill="#cbbbe0" />
      {/* kapı & pencereler */}
      <rect x="6" y="10" width="4" height="4" fill="#a855f7" />
      <rect x="7" y="10" width="2" height="4" fill="#7e22ce" />
      <rect x="9" y="12" width="1" height="1" fill="#fbbf24" />
      <rect x="4" y="9" width="2" height="2" fill="#67e8f9" />
      <rect x="10" y="9" width="2" height="2" fill="#67e8f9" />
    </svg>
  );
}

export function PixelCodeIcon({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="2" width="14" height="10" fill="#0d081c" />
      <rect x="2" y="3" width="12" height="8" fill="#d8cce8" />
      <rect x="3" y="4" width="10" height="6" fill="#150e2b" />
      {/* ayak */}
      <rect x="6" y="12" width="4" height="1" fill="#0d081c" />
      <rect x="4" y="13" width="8" height="2" fill="#0d081c" />
      <rect x="5" y="13" width="6" height="1" fill="#b6a9ce" />
      {/* </> */}
      <rect x="5" y="5" width="1" height="1" fill="#67e8f9" />
      <rect x="4" y="6" width="1" height="1" fill="#67e8f9" />
      <rect x="5" y="7" width="1" height="1" fill="#67e8f9" />
      <rect x="8" y="5" width="1" height="1" fill="#e879f9" />
      <rect x="7" y="6" width="1" height="2" fill="#e879f9" />
      <rect x="10" y="5" width="1" height="1" fill="#67e8f9" />
      <rect x="11" y="6" width="1" height="1" fill="#67e8f9" />
      <rect x="10" y="7" width="1" height="1" fill="#67e8f9" />
      <rect x="3" y="9" width="3" height="1" fill="#a855f7" />
    </svg>
  );
}

export function PixelCameraIcon({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="5" y="2" width="5" height="2" fill="#0d081c" />
      <rect x="1" y="4" width="14" height="10" fill="#0d081c" />
      <rect x="6" y="3" width="3" height="1" fill="#d8cce8" />
      <rect x="2" y="5" width="12" height="8" fill="#f6f1e7" />
      <rect x="2" y="5" width="12" height="2" fill="#a855f7" />
      <rect x="2" y="12" width="12" height="1" fill="#cbbbe0" />
      {/* flaş */}
      <rect x="11" y="6" width="2" height="1" fill="#fbbf24" />
      <rect x="3" y="3" width="2" height="1" fill="#fb7185" />
      {/* lens */}
      <rect x="5" y="6" width="6" height="6" fill="#0d081c" />
      <rect x="6" y="7" width="4" height="4" fill="#302259" />
      <rect x="6" y="7" width="3" height="3" fill="#67e8f9" />
      <rect x="7" y="8" width="2" height="2" fill="#0891b2" />
      <rect x="7" y="7" width="1" height="1" fill="#f6f1e7" />
    </svg>
  );
}

export function PixelGameIcon({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="4" width="14" height="8" fill="#0d081c" />
      <rect x="2" y="11" width="3" height="2" fill="#0d081c" />
      <rect x="11" y="11" width="3" height="2" fill="#0d081c" />
      <rect x="2" y="5" width="12" height="6" fill="#a855f7" />
      <rect x="2" y="5" width="12" height="1" fill="#d8b4fe" />
      <rect x="3" y="11" width="1" height="1" fill="#7e22ce" />
      <rect x="12" y="11" width="1" height="1" fill="#7e22ce" />
      {/* D-pad */}
      <rect x="4" y="6" width="1" height="3" fill="#f6f1e7" />
      <rect x="3" y="7" width="3" height="1" fill="#f6f1e7" />
      {/* orta */}
      <rect x="7" y="7" width="2" height="1" fill="#150e2b" />
      {/* butonlar */}
      <rect x="10" y="7" width="1" height="1" fill="#fbbf24" />
      <rect x="12" y="7" width="1" height="1" fill="#67e8f9" />
      <rect x="11" y="6" width="1" height="1" fill="#fb7185" />
      <rect x="11" y="8" width="1" height="1" fill="#e879f9" />
    </svg>
  );
}

export function PixelLoungeIcon({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* iskambil kartı (cardistry) */}
      <rect x="2" y="1" width="12" height="14" fill="#0d081c" />
      <rect x="3" y="2" width="10" height="12" fill="#f6f1e7" />
      <rect x="4" y="3" width="1" height="1" fill="#a855f7" />
      <rect x="11" y="12" width="1" height="1" fill="#a855f7" />
      {/* maça sembolü */}
      <rect x="7" y="4" width="2" height="1" fill="#302259" />
      <rect x="6" y="5" width="4" height="1" fill="#7e22ce" />
      <rect x="5" y="6" width="6" height="2" fill="#302259" />
      <rect x="6" y="8" width="1" height="1" fill="#302259" />
      <rect x="9" y="8" width="1" height="1" fill="#302259" />
      <rect x="7" y="8" width="2" height="3" fill="#302259" />
      <rect x="6" y="11" width="4" height="1" fill="#302259" />
      {/* köşe vurgu */}
      <rect x="11" y="3" width="1" height="1" fill="#fb7185" />
    </svg>
  );
}

export function PixelFloppyIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="1" width="13" height="14" fill="#0d081c" />
      <rect x="14" y="2" width="1" height="13" fill="#0d081c" />
      <rect x="2" y="2" width="11" height="12" fill="#a855f7" />
      <rect x="13" y="3" width="1" height="11" fill="#7e22ce" />
      <rect x="4" y="2" width="7" height="4" fill="#d8cce8" />
      <rect x="8" y="3" width="2" height="2" fill="#302259" />
      <rect x="4" y="8" width="8" height="6" fill="#f6f1e7" />
      <rect x="5" y="10" width="6" height="1" fill="#fb7185" />
      <rect x="5" y="12" width="4" height="1" fill="#302259" />
    </svg>
  );
}

export function ModePixelIcon({ id, size = 28, className = '' }) {
  switch (id) {
    case 'software':
      return <PixelCodeIcon size={size} className={className} />;
    case 'photography':
      return <PixelCameraIcon size={size} className={className} />;
    case 'gamejam':
      return <PixelGameIcon size={size} className={className} />;
    case 'lounge':
      return <PixelLoungeIcon size={size} className={className} />;
    default:
      return <PixelHomeIcon size={size} className={className} />;
  }
}
