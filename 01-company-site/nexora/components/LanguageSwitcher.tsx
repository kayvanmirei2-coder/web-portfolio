'use client';

import { Globe } from 'lucide-react';
import { useLanguage } from '@/lib/language';

export function LanguageSwitcher() {
  const { language, t, toggleLanguage } = useLanguage();
  const targetLanguage = language === 'fa' ? 'en' : 'fa';

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t.languageSwitcher.aria}
      className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-sm text-muted transition-colors duration-300 hover:border-gold/50 hover:text-gold"
    >
      <Globe className="size-4" aria-hidden="true" />
      {/* The label is written in the *target* language, so mark it with its own lang. */}
      <span lang={targetLanguage}>{t.languageSwitcher.label}</span>
    </button>
  );
}
