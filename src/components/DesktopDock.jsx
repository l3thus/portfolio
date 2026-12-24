import { PixelHomeIcon, ModePixelIcon } from './PixelIcons';

const SHORT_LABELS = {
  software: 'Yazılım',
  photography: 'Fotoğraf',
  gamejam: 'Game Jam',
  lounge: 'Lounge',
};

/** Sol masaüstü simge çubuğu (masaüstünde dikey, mobilde 5 sütunlu üst şerit). */
export default function DesktopDock({ modes, openIndex, onHome, onOpen }) {
  const items = [
    { key: 'home', label: 'Lobi', active: openIndex === null, onClick: onHome, icon: <PixelHomeIcon size={34} /> },
    ...modes.map((m, i) => ({
      key: m.id,
      label: SHORT_LABELS[m.id] || m.title,
      active: openIndex === i,
      onClick: () => onOpen(i),
      icon: <ModePixelIcon id={m.id} size={34} />,
    })),
  ];

  return (
    <nav
      aria-label="Masaüstü kısayolları"
      className="grid shrink-0 grid-cols-5 gap-1 border-b-2 border-panel-hi/80 bg-void/70 px-2 py-2 lg:flex lg:w-[92px] lg:flex-col lg:items-center lg:gap-4 lg:border-b-0 lg:border-r-2 lg:border-panel-hi/60 lg:bg-void/45 lg:px-2 lg:py-5"
    >
      {items.map((item) => (
        <button
          key={item.key}
          id={`dock-${item.key}`}
          type="button"
          onClick={item.onClick}
          aria-current={item.active ? 'page' : undefined}
          className="group flex flex-col items-center gap-1 outline-none lg:w-full"
        >
          <span
            className={`grid size-10 place-items-center transition-transform duration-100 lg:size-12 ${
              item.active ? 'animate-icon-hop' : 'group-hover:-translate-y-0.5'
            }`}
          >
            {item.icon}
          </span>
          <span
            className={`w-full max-w-[76px] truncate px-1 py-0.5 text-center font-display text-[10px] font-semibold tracking-wide transition-colors lg:text-[11px] ${
              item.active
                ? 'bg-ice text-void shadow-[2px_2px_0_#070410]'
                : 'bg-void/60 text-ink/90 group-hover:bg-panel-hi group-hover:text-ice'
            }`}
          >
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
