# Assets & Media Inventory — Timeliners Kolkata

## 1. Iconography
- **Library**: `lucide-react` (vector icons rendered inline as crisp SVGs).
- **Icons Used**: `Film`, `Heart`, `Sparkles`, `Clapperboard`, `Zap`, `MessageCircle`, `Play`, `Layers`, `Mail`, `Phone`, `MapPin`, `Clock`, `Send`, `CheckCircle2`, `Briefcase`, `Megaphone`, `Menu`, `X`, `ArrowRight`.

## 2. Typography Assets
- Loaded via `next/font/google` in `src/app/layout.tsx` (zero layout shift, self-hosted at build time):
  - `Syne` (`--font-syne`)
  - `Plus_Jakarta_Sans` (`--font-jakarta`)
  - `JetBrains_Mono` (`--font-jetbrains`)

## 3. Visual Effects & Backgrounds
- Pure CSS/SVG procedural film-grain dot grid (`.film-grain`) and Framer Motion animated ambient gradient orbs (`AmbientBackground.tsx`) — zero heavy raster background images required, keeping initial load fast.

## 4. Future Portfolio Assets
- `/portfolio` (`src/app/portfolio/page.tsx`) is intentionally blank. When adding reels/films later, place poster thumbnails under `public/portfolio/` or embed YouTube/Vimeo/Mux players.
