import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import DynamicIcon from './DynamicIcon';
import { icons } from '../utils/icons';
import { contact, socials, profile } from '../data/portfolioData';
import { playSound } from '../utils/soundEffects';

const { Close, Mail, Phone, Copy, Check, ExternalLink, MapPin } = icons;

/** [İletişim] butonu ile açılan sade iletişim penceresi. */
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
      className="fixed inset-0 z-50 grid place-items-center bg-void/80 p-4 backdrop-blur-[2px]"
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
        className="console-panel w-full max-w-md overflow-hidden outline-none"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 6 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        <div className="console-bar">
          <span className="flex items-center gap-1.5 text-ink/85">
            <Mail size={12} className="text-neon-ink" />
            İLETİŞİM // BAĞLANTI
          </span>
          <button
            id="contact-close"
            type="button"
            onClick={onClose}
            className="text-mute transition-colors hover:text-ink"
            aria-label="Kapat"
          >
            <Close size={15} />
          </button>
        </div>

        <div className="border-b border-border px-6 py-4">
          <h2 id="contact-title" className="font-display text-xl font-bold text-ink">
            {profile.name}
          </h2>
          <p className="mt-1 flex items-center gap-1.5 font-sans text-xs text-mute">
            <MapPin size={12} className="text-mint" /> {profile.location} · {profile.availability}
          </p>
        </div>

        <div className="space-y-5 px-6 py-5">
          <p className="font-sans text-sm leading-relaxed text-mute">{contact.message}</p>

          <div className="flex items-stretch gap-2">
            <a
              id="contact-email"
              href={`mailto:${contact.email}`}
              className="flex min-w-0 flex-1 items-center gap-2.5 border border-border bg-deep px-3.5 py-2.5 font-sans text-sm text-ink transition-colors hover:border-neon-ink/60"
            >
              <Mail size={15} className="text-neon-ink" />
              <span className="truncate">{contact.email}</span>
            </a>
            <button
              id="contact-copy-email"
              type="button"
              onClick={copyEmail}
              className="btn-quiet w-11 p-0"
              aria-label="E-postayı kopyala"
            >
              {copied ? <Check size={15} className="text-ice" /> : <Copy size={15} />}
            </button>
          </div>

          {contact.phone &&
            (/^\+?[0-9\s()-]{7,}$/.test(contact.phone.trim()) ? (
              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2.5 border border-border bg-deep px-3.5 py-2.5 font-sans text-sm text-ink transition-colors hover:border-neon-ink/60"
              >
                <Phone size={15} className="text-neon-ink" />
                <span>{contact.phone}</span>
              </a>
            ) : (
              <div className="flex items-center gap-2.5 border border-border bg-deep px-3.5 py-2.5 font-sans text-sm text-ink/90">
                <Phone size={15} className="text-neon-ink" />
                <span>{contact.phone}</span>
              </div>
            ))}

          {links.length > 0 && (
            <ul className="divide-y divide-border/60 border-t border-border/70 pt-2">
              {links.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 py-2.5 font-sans text-sm text-white transition-colors hover:text-white"
                  >
                    <DynamicIcon name={s.icon} size={15} className="text-ink/80 group-hover:text-white" />
                    <span className="font-semibold text-white">{s.label}</span>
                    <span className="truncate text-white/80 underline-offset-4 group-hover:text-white group-hover:underline">
                      {s.handle}
                    </span>
                    <ExternalLink size={14} className="ml-auto text-white/70 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
