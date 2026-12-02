'use client';

import { AppWindow, Code2, Gem, PenTool, TrendingUp, type LucideIcon } from 'lucide-react';
import { useLanguage } from '@/lib/language';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

// Icons and grid spans are matched to the services by index (same order as the dictionary).
const ICONS: LucideIcon[] = [Code2, PenTool, AppWindow, Gem, TrendingUp];
const SPANS = [
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-3',
  'md:col-span-2 lg:col-span-3',
];

export function Services() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-20 py-24 sm:py-32"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="services-title"
            eyebrow={t.services.eyebrow}
            title={t.services.title}
            description={t.services.description}
          />
        </Reveal>

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {t.services.items.map((service, index) => {
            const Icon = ICONS[index];
            return (
              <li key={service.title} className={SPANS[index]}>
                <Reveal delay={index * 0.07} className="h-full">
                  <article className="group h-full rounded-lg border border-white/10 bg-surface/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-surface">
                    <span className="mb-6 inline-flex size-12 items-center justify-center rounded-lg border border-gold/30 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className="mt-3 text-muted">{service.description}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
