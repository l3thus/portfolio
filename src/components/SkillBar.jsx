import { motion } from 'framer-motion';

const TOTAL_BLOCKS = 10;

const TONE_COLOR = {
  neon: 'bg-neon shadow-[inset_0_2px_0_rgb(233_213_255/0.45)]',
  ice: 'bg-ice shadow-[inset_0_2px_0_rgb(207_250_254/0.55)]',
  gold: 'bg-gold shadow-[inset_0_2px_0_rgb(254_243_199/0.55)]',
  coral: 'bg-coral shadow-[inset_0_2px_0_rgb(255_228_230/0.55)]',
  magenta: 'bg-magenta shadow-[inset_0_2px_0_rgb(250_232_255/0.5)]',
};

/** 10 parçalı klasik RPG piksel istatistik / yetenek barı. */
export default function SkillBar({ name, level, label, delay = 0, tone = 'neon', compact = false }) {
  const filled = Math.round((Math.max(0, Math.min(100, level)) / 100) * TOTAL_BLOCKS);
  const fillClass = TONE_COLOR[tone] || TONE_COLOR.neon;

  return (
    <div className={compact ? 'space-y-1' : 'space-y-1.5'}>
      <div className="flex items-baseline justify-between gap-2">
        <span className={`font-display font-semibold text-ink ${compact ? 'text-[13px]' : 'text-sm'}`}>
          {name}
        </span>
        <span className="flex items-baseline gap-2 font-mono text-[10px] text-mute">
          {label && <span className="text-ice/90">{label}</span>}
          <span className="font-retro text-base leading-none text-gold">{String(level).padStart(2, '0')}</span>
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
        {Array.from({ length: TOTAL_BLOCKS }).map((_, i) => {
          const on = i < filled;
          return (
            <motion.span
              key={i}
              initial={on ? { opacity: 0.25, scaleY: 0.5 } : false}
              animate={on ? { opacity: 1, scaleY: 1 } : undefined}
              transition={{ duration: 0.16, delay: delay + i * 0.03 }}
              className={`border border-pxshadow ${compact ? 'h-2.5' : 'h-3'} ${on ? fillClass : 'bg-deep'}`}
            />
          );
        })}
      </div>
    </div>
  );
}
