# Responsive & Breakpoints — Timeliners Kolkata

## 1. Breakpoint Strategy (Tailwind CSS)
- **Mobile (`< 640px`, base)**: Single-column stacked layouts, `px-4`, hamburger drawer in `LiquidNavbar`, full-width action buttons where appropriate.
- **Small Tablet (`sm: >= 640px`)**: `px-6`, 2-column form inputs, horizontal package row alignment (`sm:flex-row`).
- **Tablet (`md: >= 768px`)**: Desktop `LiquidNavbar` links visible (`md:flex`), 2-column bento grids (`md:grid-cols-2`), 2-column footer.
- **Desktop (`lg: >= 1024px`)**: `max-w-6xl` centered container (`px-8`), 12-column hero split (`7/5`), 4-column process cards (`lg:grid-cols-4`), 3-column pricing grid (`lg:grid-cols-3`), 4-column footer.

## 2. Overflow Prevention Rules
- `body` enforces `overflow-x: hidden`.
- `AmbientBackground` uses `fixed inset-0 overflow-hidden` so drifting blurred orbs never widen the document scroll width.
- Long email addresses (`thetimelinerskolkata@gmail.com`, `business@thetimelinerskolkata.com`) use `break-all` on narrow mobile screens.
- `KineticMarquee` is wrapped in `overflow-hidden` so its doubled track never causes horizontal scrollbars.
