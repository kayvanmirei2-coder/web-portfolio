'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';
import { LanguageProvider } from '@/lib/language';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      {/* "user" = respect the visitor's reduced-motion setting everywhere. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageProvider>
  );
}
