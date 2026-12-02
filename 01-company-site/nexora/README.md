# NEXORA — bilingual (Persian / English) agency website

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion · Lucide.
NEXORA is a **fictional** agency; all figures, projects and contact details are demo content.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build      # production build
npm start          # serve the production build
```

Fonts (Vazirmatn, Inter) are downloaded by `next/font/google` at build time, so the first
`dev`/`build` needs an internet connection.

## Structure

```
app/            layout.tsx (fonts, metadata, <html lang dir>), page.tsx, globals.css,
                icon.svg (favicon), opengraph-image.tsx (social preview)
components/     one file per section (Hero, Services, About, Statistics, Projects,
                Process, Contact, Footer) + Navbar, LanguageSwitcher
components/ui/  small reusable pieces: Reveal (scroll animation), SectionHeading,
                Logo, button-styles
lib/            translations.ts (ALL text, fa + en), language.tsx (state + hook),
                utils.ts, use-active-section.ts
```

## How the two languages work

1. `lib/translations.ts` holds every string. The Persian dictionary is typed as the
   English one, so a missing key is a TypeScript error.
2. `LanguageProvider` stores the language (default `fa`, remembered in `localStorage`)
   and sets `<html lang>` and `<html dir>`.
3. Components call `const { t } = useLanguage()` and render `t.something`.
4. Layout uses Tailwind *logical* classes (`ms-`, `ps-`, `start-0`, `text-start`, `border-s`)
   so RTL/LTR flips without duplicate CSS. Direction-specific tweaks use `rtl:` / `ltr:`.
5. Letter-spacing/uppercase is applied only under `ltr:` (it breaks Persian letter joining).

## Known limitations / next steps

- **Contact form is a frontend demo.** It validates locally and shows a success state;
  nothing is sent. Replace the comment in `handleSubmit` (components/Contact.tsx) with a call
  to a Route Handler or an email service to make it real.
- **Language is client-side state**, not separate URLs. The server always renders Persian.
  For real SEO per language, move to `/fa` and `/en` routes (`app/[lang]/...`).
- Project previews are CSS mockups (no image files); `public/images/` is empty on purpose.
- Social links are placeholders pointing to each platform's home page.
