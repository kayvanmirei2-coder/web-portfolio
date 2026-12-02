'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/language';
import { useActiveSection } from '@/lib/use-active-section';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './ui/Logo';
import { buttonStyles } from './ui/button-styles';

const NAV_IDS = ['home', 'services', 'about', 'projects'] as const;
// Includes sections that are not in the menu, so the highlight clears correctly.
const SECTION_IDS = ['home', 'services', 'about', 'projects', 'process', 'contact'] as const;

export function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  // Glass background only after the page has been scrolled a little.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: close on Escape, lock page scroll, close when growing to desktop width.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    mediaQuery.addEventListener('change', onChange);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      mediaQuery.removeEventListener('change', onChange);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-navy"
      >
        {t.common.skipToContent}
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
          isScrolled || isOpen
            ? 'border-white/10 bg-navy/80 backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Logo />

          {/* Desktop navigation */}
          <nav aria-label={t.nav.ariaMain} className="hidden md:block">
            <ul className="flex items-center gap-9">
              {NAV_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={activeSection === id ? 'location' : undefined}
                    className={cn(
                      'relative py-1 text-sm transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100',
                      activeSection === id ? 'text-gold after:scale-x-100' : 'text-muted',
                    )}
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <a href="#contact" className={cn(buttonStyles('primary', 'sm'), 'hidden md:inline-flex')}>
              {t.nav.contact}
            </a>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 text-ink transition-colors hover:border-gold/50 hover:text-gold md:hidden"
            >
              {isOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen ? (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="overflow-hidden border-t border-white/10 md:hidden"
            >
              <nav aria-label={t.nav.ariaMain} className="container-x py-6">
                <ul className="flex flex-col">
                  {NAV_IDS.map((id) => (
                    <li key={id} className="border-b border-white/5">
                      <a
                        href={`#${id}`}
                        onClick={closeMenu}
                        aria-current={activeSection === id ? 'location' : undefined}
                        className={cn(
                          'block py-4 text-lg transition-colors',
                          activeSection === id ? 'text-gold' : 'text-ink hover:text-gold',
                        )}
                      >
                        {t.nav[id]}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className={cn(buttonStyles('primary'), 'mt-6 w-full')}
                >
                  {t.nav.contact}
                </a>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
