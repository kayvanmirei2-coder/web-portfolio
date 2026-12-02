'use client';

import { useLanguage } from '@/lib/language';
import { formatNumber } from '@/lib/utils';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function Process() {
  const { language, t } = useLanguage();

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="scroll-mt-20 border-y border-white/10 bg-surface/40 py-24 sm:py-32"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading id="process-title" eyebrow={t.process.eyebrow} title={t.process.title} />
        </Reveal>

        <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-5">
          {t.process.steps.map((step, index) => (
            <li key={step.title} className="relative border-t border-white/10 pt-6">
              <span aria-hidden="true" className="absolute -top-[5px] start-0 size-2.5 rounded-full bg-gold" />
              <Reveal delay={index * 0.08}>
                <span className="text-sm font-medium text-gold">
                  {formatNumber(index + 1, language, { minimumIntegerDigits: 2 })}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
