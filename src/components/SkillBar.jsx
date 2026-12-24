const TOTAL_BLOCKS = 10;

const TONE_MAP = {
  neon: 'bg-neon-ink',
  ice: 'bg-ice',
  gold: 'bg-gold',
  mint: 'bg-mint',
  rose: 'bg-rose',
};

/** 10 parçalı retro RPG seviye göstergesi. */
export default function SkillBar({ name, level, label, compact = false, tone = 'neon' }) {
  const filled = Math.round((Math.max(0, Math.min(100, level)) / 100) * TOTAL_BLOCKS);
  const fillClass = TONE_MAP[tone] || TONE_MAP.neon;

  return (
    <div className={compact ? 'space-y-1' : 'space-y-1.5'}>
      <div className="flex items-baseline justify-between gap-3">
        <span className={`font-display text-ink ${compact ? 'text-[13px]' : 'text-sm'}`}>
          {name}
        </span>
        <span className="flex items-baseline gap-2 font-mono text-[11px] text-mute">
          {label && <span>{label}</span>}
          <span className="tabular-nums text-ink/80">{String(level).padStart(2, '0')}</span>
        </span>
      </div>
      <div
        className="grid grid-cols-10 gap-1"
        role="meter"
        aria-label={name}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={level}
      >
        {Array.from({ length: TOTAL_BLOCKS }).map((_, i) => (
          <span
            key={i}
            className={`${compact ? 'h-1.5' : 'h-2'} ${
              i < filled
                ? `${fillClass} shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]`
                : 'border border-border/60 bg-deep'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
