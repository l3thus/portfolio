/**
 * Dış bağlantı veya pasif yer tutucu buton (Yazılım projeleri ve Oyunlarım için ortak).
 */
export default function ActionLink({ href, icon: Icon, children, primary = false, size = 'md' }) {
  const isSmall = size === 'sm';
  const iconSize = isSmall ? 14 : 15;

  if (!href) {
    return (
      <span
        className={`inline-flex cursor-not-allowed items-center border border-border/50 font-display text-mute/50 ${
          isSmall ? 'gap-1.5 px-3 py-1.5 text-xs' : 'gap-2 px-4 py-2 text-sm'
        }`}
        title="Link yakında eklenecek"
      >
        <Icon size={iconSize} /> {children}
      </span>
    );
  }

  const className = primary
    ? isSmall
      ? 'btn-accent px-3 py-1.5 text-xs'
      : 'btn-accent'
    : isSmall
      ? 'btn-quiet'
      : 'btn-quiet px-4 py-2 text-sm';

  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      <Icon size={iconSize} /> {children}
    </a>
  );
}
