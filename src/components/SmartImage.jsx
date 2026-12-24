import { useState } from 'react';
import { icons } from '../utils/icons';

const { Image } = icons;

/** Görsel bulunamazsa sakin bir yer tutucu gösterir. */
export default function SmartImage({ src, alt = '', className = '', imgClassName = '', ...rest }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-deep text-mute ${className}`}
        role="img"
        aria-label={alt || 'Görsel yer tutucu'}
      >
        <Image size={20} className="text-mute/70" />
        <span className="px-3 text-center font-mono text-[11px]">
          {src ? src : 'Görsel eklenecek'}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-deep ${className}`}>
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
