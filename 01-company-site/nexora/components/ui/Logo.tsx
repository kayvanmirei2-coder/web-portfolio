import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      aria-label="NEXORA"
      dir="ltr"
      className={cn('inline-flex items-center gap-3 text-ink', className)}
    >
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="1.5" y="1.5" width="29" height="29" rx="6" fill="none" stroke="#C6A46A" strokeWidth="1.5" />
        <path d="M10 23V9l12 14V9" fill="none" stroke="#C6A46A" strokeWidth="2.4" strokeLinecap="square" />
      </svg>
      <span className="font-[family-name:var(--font-inter)] text-[1.05rem] font-semibold tracking-[0.28em]">
        NEXORA
      </span>
    </a>
  );
}
