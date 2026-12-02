import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter, Vazirmatn } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const description =
  'NEXORA is a premium digital agency crafting websites, web applications, brand identities and digital strategy. | NEXORA یک آژانس دیجیتال پریمیوم برای طراحی و توسعه وب‌سایت، اپلیکیشن وب و هویت بصری است.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'NEXORA | آژانس دیجیتال پریمیوم — Premium Digital Agency',
  description,
  openGraph: {
    title: 'NEXORA — Premium Digital Agency',
    description,
    siteName: 'NEXORA',
    type: 'website',
    locale: 'fa_IR',
    alternateLocale: ['en_US'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEXORA — Premium Digital Agency',
    description,
  },
};

export const viewport: Viewport = {
  themeColor: '#101827',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // Persian is the default, so the server renders RTL. LanguageProvider
    // updates lang/dir on the client when the visitor switches language.
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
