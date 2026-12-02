'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { translations, type Dictionary, type Language } from './translations';

const STORAGE_KEY = 'nexora-language';

type LanguageContextValue = {
  language: Language;
  dir: 'rtl' | 'ltr';
  t: Dictionary;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Persian is the default. The server always renders Persian, so the first
  // client render must match it; a saved choice is applied right after mount.
  const [language, setLanguage] = useState<Language>('fa');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'fa' || saved === 'en') setLanguage(saved);
    } catch {
      // localStorage can be unavailable (private mode); the default is fine.
    }
  }, []);

  // Keep <html lang> and <html dir> in sync. This is what flips the whole
  // layout between RTL and LTR (Tailwind's logical utilities follow `dir`).
  useEffect(() => {
    const dir = language === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    document.title = translations[language].meta.title;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // ignore
    }
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => (current === 'fa' ? 'en' : 'fa'));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      dir: language === 'fa' ? 'rtl' : 'ltr',
      t: translations[language],
      toggleLanguage,
    }),
    [language, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return context;
}
