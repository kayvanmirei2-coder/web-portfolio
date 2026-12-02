'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/language';

// Logical positions (start/end) so the chips mirror correctly in RTL.
const CHIP_POSITIONS = ['start-[0%] top-[14%]', 'end-[0%] top-[46%]', 'start-[10%] bottom-[8%]'];

/** Art-directed focal point for the hero: orbiting geometry around a monogram card. */
export function HeroVisual() {
  const { t } = useLanguage();

  return (
    <div
      role="img"
      aria-label={t.hero.visualLabel}
      className="relative mx-auto aspect-square w-full max-w-[460px]"
    >
      <div aria-hidden="true" className="absolute inset-0 rounded-full border border-white/10" />
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full border border-white/10" />

      {/* Slowly rotating squares */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[20%] rounded-lg border border-gold/40"
        initial={{ rotate: 45 }}
        animate={{ rotate: 405 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-[27%] rounded-lg border border-white/10"
        initial={{ rotate: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
      />

      {/* Gold dot travelling around the outer ring */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
      </motion.div>

      {/* Focal point: monogram card */}
      <div
        aria-hidden="true"
        className="absolute inset-[35%] flex items-center justify-center rounded-lg border border-white/10 bg-surface shadow-2xl shadow-black/40"
      >
        <span className="font-[family-name:var(--font-inter)] text-5xl font-semibold text-gold sm:text-6xl">
          N
        </span>
      </div>

      {/* Floating discipline chips */}
      {t.hero.chips.map((chip, index) => (
        <motion.div
          key={chip}
          aria-hidden="true"
          className={`absolute ${CHIP_POSITIONS[index]} flex items-center gap-2 rounded-full border border-white/10 bg-surface/90 px-4 py-2 text-sm text-ink backdrop-blur`}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.6 }}
        >
          <span className="size-1.5 rounded-full bg-gold" />
          {chip}
        </motion.div>
      ))}
    </div>
  );
}
