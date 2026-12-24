import { useState } from 'react';
import { ImageOff } from 'lucide-react';

/** Görsel bulunamazsa (henüz eklenmemişse) retro çerçeveli bir yer tutucu gösterir. */
export default function SmartImage({ src, alt = '', className = '', imgClassName = '', ...rest }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-deep text-mute ${className}`}
        role="img"
        aria-label={alt || 'Görsel yer tutucu'}
      >
        <ImageOff size={22} strokeWidth={1.6} className="text-ice/70" />
        <span className="px-3 text-center font-mono text-[10px] tracking-wider">
          {src ? src : 'Görsel eklenecek'}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
        {...rest}
      />
    </div>
  );
}
