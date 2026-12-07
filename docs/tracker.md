# Progress & Bug Log (`tracker.md`) — Timeliners Kolkata

## Completed Features
- [x] Next.js 16 App Router + Tailwind CSS v4 + Framer Motion setup.
- [x] Liquid Glass UI system (`LiquidGlassCard` with mouse-tracking spotlight & conic border glow, `MagneticButton`, `TimecodeHUD`, `KineticMarquee`).
- [x] Home page (`/`) with Hero timeline visualizer, What We Edit (Weddings, Events, Reels, Films), and 4-step Our Process.
- [x] About page (`/about`) with studio philosophy and Baguiati Kolkata base.
- [x] Pricing page (`/pricing`) with interactive filter tabs, Bengali & Non-Bengali Wedding Priority Delivery packages, Reels, Corporate, and Commercial rates + WhatsApp booking links.
- [x] Portfolio page (`/portfolio`) kept intentionally blank.
- [x] Contact page (`/contact`) with all emails, phone, WhatsApp Fastest!, Baguiati address, working hours, and interactive brief form.
- [x] Full 16-file documentation suite in `docs/`.

## Architectural Decisions
- **Centralized `src/data/studio.ts`**: Prevents pricing or contact drift across `/`, `/pricing`, `/contact`, and `Footer`.
- **WhatsApp Direct Handoff**: Chosen for v1 bookings so clients reach the studio in one tap without backend friction.

## Known Bugs / Open Items
- None blocking v1 launch.
