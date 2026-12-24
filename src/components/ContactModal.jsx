import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Mail, Phone, Copy, Check, ExternalLink, MapPin } from 'lucide-react';
import { contact, socials, profile } from '../data/portfolioData';
import { getIcon } from '../utils/icons';
import { playSound } from '../utils/soundEffects';

/** [İLETİŞİM] butonu ile açılan retro iletişim penceresi. */
export default function ContactModal({ onClose }) {
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => dialogRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      playSound('click');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* pano izni yoksa sessizce geç */
    }
  };

  const links = socials.filter((s) => s.url);

  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-void/78 p-4 backdrop-blur-[2px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="pwin w-full max-w-md outline-none"
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.97 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <div className="pwin-bar">
          <span className="pwin-title">
            <Mail size={14} className="text-ice" />
            İletişim // Kanal Aç
          </span>
          <button
            id="contact-close"
            type="button"
            onClick={onClose}
            className="pwin-nub size-6 hover:bg-coral hover:text-void"
            aria-label="Kapat"
          >
            <X size={13} />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div>
            <h2 id="contact-title" className="pixel-heading font-display text-2xl font-bold text-ink">
              {profile.name}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 font-sans text-xs text-mute">
              <MapPin size={12} className="text-coral" /> {profile.location}
            </p>
          </div>

          <p className="font-sans text-sm leading-relaxed text-ink/85">{contact.message}</p>

          <div className="flex items-center gap-2 border-2 border-ice/40 bg-deep px-3 py-2 font-mono text-[11px] text-ice">
            <span className="size-1.5 animate-pulse-dot bg-coral" />
            {profile.availability}
          </div>

          {/* E-posta */}
          <div className="flex items-stretch gap-2">
            <a
              id="contact-email"
              href={`mailto:${contact.email}`}
              className="flex min-w-0 flex-1 items-center gap-2.5 border-2 border-panel-hi bg-deep px-3 py-2.5 font-sans text-sm text-ink transition-colors hover:border-ice"
            >
              <Mail size={15} className="shrink-0 text-gold" />
              <span className="truncate">{contact.email}</span>
            </a>
            <button
              id="contact-copy-email"
              type="button"
              onClick={copyEmail}
              className="hud-btn w-11 justify-center p-0"
              aria-label="E-postayı kopyala"
            >
              {copied ? <Check size={15} className="text-ice" /> : <Copy size={15} />}
            </button>
          </div>

          {contact.phone && (
            <a
              href={`tel:${contact.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2.5 border-2 border-panel-hi bg-deep px-3 py-2.5 font-sans text-sm text-ink transition-colors hover:border-ice"
            >
              <Phone size={15} className="text-gold" />
              <span>{contact.phone}</span>
            </a>
          )}

          {/* Sosyal */}
          {links.length > 0 && (
            <div className="border-t-2 border-panel-hi/60 pt-3.5">
              <p className="hud-label mb-2">Bağlantılar</p>
              <ul className="grid gap-1.5">
                {links.map((s) => {
                  const Icon = getIcon(s.icon);
                  return (
                    <li key={s.id}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-3 border border-transparent px-2 py-1.5 font-sans text-sm text-ink/90 transition-colors hover:border-panel-hi hover:bg-deep hover:text-ice"
                      >
                        <Icon size={15} className="text-gold" />
                        <span className="font-semibold">{s.label}</span>
                        <span className="truncate text-mute">{s.handle}</span>
                        <ExternalLink size={13} className="ml-auto shrink-0 text-ice opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
