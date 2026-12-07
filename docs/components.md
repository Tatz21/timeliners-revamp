# Component Specifications — Timeliners Kolkata

## 1. `LiquidGlassCard` (`src/components/ui/LiquidGlassCard.tsx`)
- **Props**: `children`, `className`, `spotlightColor`, `borderGlow`, `hoverLift`, `onClick`.
- **States**:
  - *Default*: Translucent `.liquid-glass` surface with top specular rim.
  - *Hover*: Spring lift (`y: -5, scale: 1.01`) + mouse-following radial spotlight.
  - *Active/Tap*: Subtle scale compression (`scale: 0.99`) when clickable.
  - *BorderGlow*: Animated 8s conic gradient border beam behind an inner `#0a0a0f/85` surface.

## 2. `MagneticButton` (`src/components/ui/MagneticButton.tsx`)
- **Variants**: `primary` (violet-fuchsia gradient), `glass` (`.liquid-glass-pill`), `amber` (warm cinema gold), `whatsapp` (emerald-teal).
- **Sizes**: `sm`, `md`, `lg`.
- **States**: Cursor-following magnetic offset (`0.16x`), diagonal liquid sheen sweep on hover, `scale: 0.96` on tap.

## 3. `MotionPrimitives` (`src/components/ui/MotionPrimitives.tsx`)
- `ScrollReveal`: Blur-to-sharp + slide reveal triggered once at `15%` viewport intersection.
- `StaggerGrid` / `StaggerItem`: `0.1s` staggered bento entrance.
- `TimecodeHUD`: Live 24fps ticking `REC | 00:MM:SS:FF` pill.
- `KineticMarquee`: Infinite linear horizontal ticker strip.

## 4. `LiquidNavbar` & `Footer` (`src/components/layout/`)
- Floating pill navbar with `layoutId="navbar-liquid-pill"` active route spring transition and animated mobile drawer.
