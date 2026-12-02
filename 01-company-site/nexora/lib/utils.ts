import type { Language } from './translations';

/** Joins class names, ignoring falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Formats a number with Persian digits (fa) or Latin digits (en). */
export function formatNumber(
  value: number,
  language: Language,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(language === 'fa' ? 'fa-IR' : 'en-US', options).format(value);
}
