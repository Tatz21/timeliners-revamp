# Launch & QA Checklist - Timeliners Kolkata

**Final QA Sign-Off:** ___________________________  
**Date & Time Live:** ______________________  
**Lighthouse Score (Mobile / Desktop):** _____ / _____

---

## 1. Layout, Responsiveness & UI Polish
- [x] Zero horizontal scrolling: `overflow-x: hidden` on `body` and `fixed inset-0 overflow-hidden` on ambient background; verify at `320px`, `375px`, `768px`, and `1440px+`.
- [x] Mobile navigation works: Open, close (`Esc` or toggle), and tap every link in `LiquidNavbar` without overlap.
- [x] No overlapping or clipped text across headings, buttons, badges, and glass sheets.
- [x] Consistent spacing & alignment across all sections.
- [x] Typography & readability: Web fonts (`Bricolage Grotesque`, `Manrope`, `JetBrains Mono`) and readable body sizing (`16px` inputs & body copy).
- [x] Media & 3D canvas aspect ratios: Three.js WebGL canvas resizes cleanly with `devicePixelRatio` capped at `2`.
- [x] No placeholder content: All copy, INR pricing, and Baguiati contact details are real (with `/portfolio` intentionally blank).

## 2. Links, Navigation & Routing
- [x] Zero broken links (404s): All header, footer, and legal routes exist.
- [x] Logo links to homepage (`/`).
- [x] Clickable contact details: `tel:+919330346178`, `mailto:thetimelinerskolkata@gmail.com`, `mailto:business@thetimelinerskolkata.com`.
- [x] External & WhatsApp links use `target="_blank" rel="noopener noreferrer"`.
- [x] Smooth scrolling with `scroll-padding-top: 6rem` so sticky header never covers anchor headings.
- [x] Custom 404 (`src/app/not-found.tsx`) and 500 (`src/app/error.tsx`) pages implemented.
- [x] Clean URLs (`trailingSlash: false` in `next.config.ts`) and canonical URLs configured.

## 3. Forms, Inputs & Interactivity
- [x] End-to-end WhatsApp brief form in `/contact`.
- [x] Inline validation & error states (`name`, `phone`, `message`).
- [x] Loading spinner (`isSubmitting`) and confirmation status (`role="status"`).
- [x] Spam protection: Hidden honeypot field (`#company-website`).
- [x] Interactive hover, active, and `focus-visible` states across buttons, tabs, and accordions.
- [x] Zero hydration or console errors (`suppressHydrationWarning` on `html`/`body`).

## 4. Accessibility (A11Y)
- [x] High-contrast `#faf8f5` on `#050507` obsidian canvas (exceeds WCAG AA 4.5:1).
- [x] Keyboard navigation: Visible `:focus-visible` ring (`#fbbf24`) and `Esc` closes mobile menu.
- [x] Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), single `<h1>` per page, and `<label htmlFor>` on all form inputs.
- [x] ARIA labels and `aria-expanded` on icon/toggle buttons.

## 5. Performance & Core Web Vitals
- [x] AVIF/WebP image format config in `next.config.ts`.
- [x] Zero layout shift (explicit `h-[360px] sm:h-[420px]` on 3D canvas).
- [x] Production JS/CSS minification & static prerendering via `next build`.
- [ ] Run Google PageSpeed Insights / Lighthouse in production and record M/D scores above.

## 6. Technical SEO & Social Sharing
- [x] Unique `<title>` and `meta description` per route (`layout.tsx` + route layouts).
- [x] Single `<h1>` followed by `<h2>` / `<h3>` hierarchy.
- [x] SVG favicon (`src/app/icon.svg`) and web manifest (`src/app/manifest.ts`).
- [x] Open Graph & Twitter card metadata configured in `src/app/layout.tsx`.
- [x] Dynamic `/sitemap.xml` (`src/app/sitemap.ts`) and `/robots.txt` (`src/app/robots.ts`).
- [x] Structured data (`LocalBusiness` JSON-LD) embedded in `src/app/layout.tsx`.

## 7. Security, Privacy & Compliance
- [ ] HTTPS & SSL active on production host (Vercel).
- [x] Security headers configured in `next.config.ts`: HSTS, CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- [x] Zero client-side secrets; `poweredByHeader: false`.
- [x] Legal pages published: `/privacy`, `/terms`, `/cookies` linked in `Footer`.
- [x] GDPR/CCPA Cookie Consent Banner (`CookieBanner.tsx`) implemented.

## 8. Hosting, Analytics & Post-Launch
- [ ] Deploy to Vercel and connect custom domain (`thetimelinerskolkata.com`).
- [ ] Verify `/sitemap.xml` in Google Search Console.
