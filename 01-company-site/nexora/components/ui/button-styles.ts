import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary';
type Size = 'sm' | 'md';

/** Shared button look. Works for both <a> and <button> elements. */
export function buttonStyles(variant: Variant = 'primary', size: Size = 'md'): string {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-300',
    size === 'sm' ? 'px-5 py-2.5 text-sm' : 'px-7 py-3.5 text-sm sm:text-base',
    variant === 'primary'
      ? 'bg-gold text-navy hover:bg-[#d6b87f]'
      : 'border border-white/15 text-ink hover:border-gold/60 hover:text-gold',
  );
}
