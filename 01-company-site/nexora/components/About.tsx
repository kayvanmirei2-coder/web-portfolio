'use client';

import { Compass, Layers, ShieldCheck, Zap, type LucideIcon } from 'lucide-react';
import { useLanguage } from '@/lib/language';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const STRENGTH_ICONS: LucideIcon[] = [Compass, Layers, Zap, ShieldCheck];

/** Decorative composition: a circle and a square overlapping on a grid. */
function AboutVisual() {
  const { t } = useLanguage();
  const [labelTop, labelBottom] = t.about.visualLabels;

  return (
    <div role="img" aria-label={t.about.visualAlt} className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden="true"
        className="absolute -inset-3 translate-x-3 translate-y-3 rounded-lg border border-gold/30 rtl:-translate-x-3"
      />
      <div
        aria-hidden="true"
        className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-surface"
      >
        <div className="bg-grid absolute inset-0" />
        <span className="absolute start-[10%] top-[12%] size-[52%] rounded-full border border-gold/60" />
        <span className="absolute end-[10%] top-[30%] size-[44%] rounded-lg border border-gold/40 bg-gold/15" />
        <span className="absolute start-[34%] top-[46%] size-3 rounded-full bg-gold" />
        <div className="absolute inset-x-6 bottom-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-muted">
          <span>{labelTop}</span>
          <span className="text-gold">×</span>
          <span>{labelBottom}</span>
        </div>
      </div>
    </div>
  );
}

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <Reveal>
            <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} />
            <p className="mt-6 text-base text-muted sm:text-lg">{t.about.description}</p>
          </Reveal>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {t.about.strengths.map((strength, index) => {
              const Icon = STRENGTH_ICONS[index];
              return (
                <li key={strength.title}>
                  <Reveal delay={index * 0.07}>
                    <Icon className="mb-3 size-5 text-gold" aria-hidden="true" />
                    <h3 className="text-lg font-semibold">{strength.title}</h3>
                    <p className="mt-1.5 text-sm text-muted">{strength.description}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <AboutVisual />
        </Reveal>
      </div>
    </section>
  );
}
