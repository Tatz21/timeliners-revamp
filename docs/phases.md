# Implementation Roadmap (Phases) — Timeliners Kolkata

## Phase 1: Foundation & Liquid Glass System (Completed)
- Scaffold Next.js 16 + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide Icons.
- Configure `Syne`, `Plus Jakarta Sans`, and `JetBrains Mono` fonts.
- Build `LiquidGlassCard`, `MagneticButton`, `MotionPrimitives`, `AmbientBackground`, `LiquidNavbar`, and `Footer`.

## Phase 2: Core Pages & Studio Data (Completed)
- Centralize services, process, exact `₹` pricing, and contact details in `src/data/studio.ts`.
- Build `/`, `/about`, `/pricing`, blank `/portfolio`, and `/contact`.

## Phase 3: Documentation & QA (Completed)
- Generate all 16 specification documents in `docs/`.
- Verify TypeScript compilation, ESLint, production build (`npm run build`), and responsive rendering.

## Phase 4: Future Enhancements (Optional)
- Populate `/portfolio` with real showreel videos / Mux embeds.
- Connect `/contact` form to Resend API or Supabase `inquiries` table.
- Configure custom domain `thetimelinerskolkata.com` on Vercel.
