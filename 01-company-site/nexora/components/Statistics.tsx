'use client';

import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/lib/language';
import { formatNumber } from '@/lib/utils';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

/** Counts up from 0 to `value` the first time it scrolls into view. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { language } = useLanguage();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value]);

  // Persian uses the Arabic percent sign.
  const shownSuffix = suffix === '%' && language === 'fa' ? '٪' : suffix;

  return (
    // dir="ltr" keeps "50+" in the same visual order as the digits in both languages.
    <span ref={ref} dir="ltr">
      {formatNumber(display, language)}
      {shownSuffix}
    </span>
  );
}

export function Statistics() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="stats-title"
      className="border-y border-white/10 bg-surface/40 py-20 sm:py-24"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading id="stats-title" eyebrow={t.statistics.eyebrow} title={t.statistics.title} />
        </Reveal>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {t.statistics.items.map((item, index) => (
            // The Reveal wrapper is the <div> group allowed directly inside <dl>.
            // DOM order is term -> value (correct semantics); flex-col-reverse shows the number on top.
            <Reveal
              key={item.label}
              delay={index * 0.08}
              className="flex flex-col-reverse border-s border-gold/40 ps-5"
            >
              <dt className="mt-2 text-sm text-muted sm:text-base">{item.label}</dt>
              <dd className="text-4xl font-semibold text-ink sm:text-5xl">
                <Counter value={item.value} suffix={item.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>

        <p className="mt-12 text-sm text-muted/80">{t.statistics.note}</p>
      </div>
    </section>
  );
}
