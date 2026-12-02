'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/language';
import { cn } from '@/lib/utils';
import { HeroVisual } from './HeroVisual';
import { buttonStyles } from './ui/button-styles';

/** Renders the headline with the accent phrase highlighted in gold. */
function Headline({ title, accent }: { title: string; accent: string }) {
  const index = title.indexOf(accent);
  if (index === -1) return <>{title}</>;
  return (
    <>
      {title.slice(0, index)}
      <span className="text-gold">{accent}</span>
      {title.slice(index + accent.length)}
    </>
  );
}

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] scroll-mt-20 items-center overflow-hidden pb-20 pt-32"
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-40 end-0 -z-10 size-[520px] rounded-full bg-gold/5 blur-3xl"
      />

      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-6 flex items-center gap-3 text-sm font-medium text-gold ltr:uppercase ltr:tracking-[0.2em]">
            <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
            {t.hero.eyebrow}
          </p>
          <h1 id="hero-title" className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
            <Headline title={t.hero.title} accent={t.hero.accent} />
          </h1>
          <p className="mt-7 max-w-xl text-base text-muted sm:text-lg">{t.hero.description}</p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#services" className={buttonStyles('primary')}>
              {t.hero.ctaServices}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </a>
            <a href="#projects" className={cn(buttonStyles('secondary'))}>
              {t.hero.ctaWork}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
