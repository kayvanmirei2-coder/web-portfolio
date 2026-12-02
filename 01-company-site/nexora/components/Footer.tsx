'use client';

import { ArrowUp } from 'lucide-react';
import { useLanguage } from '@/lib/language';
import { formatNumber } from '@/lib/utils';
import { Logo } from './ui/Logo';

const NAV_IDS = ['home', 'services', 'about', 'projects', 'contact'] as const;

// Placeholder social links: they point to each platform's home page.
const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Telegram', href: 'https://telegram.org/' },
];

export function Footer() {
  const { language, t } = useLanguage();
  const year = formatNumber(new Date().getFullYear(), language, { useGrouping: false });

  return (
    <footer className="border-t border-white/10 bg-surface/40">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm text-muted">{t.footer.description}</p>
          </div>

          <nav aria-labelledby="footer-nav-title">
            <h2 id="footer-nav-title" className="text-sm font-semibold text-ink">
              {t.footer.navigation}
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_IDS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-muted transition-colors hover:text-gold">
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services-title">
            <h2 id="footer-services-title" className="text-sm font-semibold text-ink">
              {t.footer.services}
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {t.services.items.map((service) => (
                <li key={service.title}>
                  <a href="#services" className="text-muted transition-colors hover:text-gold">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-ink">{t.footer.social}</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-muted transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted/70">{t.footer.socialNote}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              © <span>{year}</span> NEXORA. {t.footer.rights}
            </p>
            <p className="text-xs text-muted/70">{t.footer.demoNote}</p>
          </div>
          <a
            href="#home"
            className="inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
