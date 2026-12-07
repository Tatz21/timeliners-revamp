# AI Coding Guardrails & Rules — Timeliners Kolkata

## 1. Folder Structure
- `src/app/`: App Router pages (`page.tsx`, `about/page.tsx`, `pricing/page.tsx`, `portfolio/page.tsx`, `contact/page.tsx`) and `globals.css` / `layout.tsx`.
- `src/components/ui/`: Reusable Liquid Glass & Framer Motion primitives (`LiquidGlassCard`, `MagneticButton`, `MotionPrimitives`).
- `src/components/layout/`: Persistent shell (`AmbientBackground`, `LiquidNavbar`, `Footer`).
- `src/data/`: Single source of truth for studio copy, pricing, and contact info (`studio.ts`).
- `docs/`: All 16 project specification documents.

## 2. Coding & UI Constraints
- **Single Source of Truth**: Never hardcode prices, emails, phone numbers, or addresses inside JSX pages—import from `src/data/studio.ts`.
- **Portfolio Guardrail**: Keep `src/app/portfolio/page.tsx` blank until the studio owner provides real video assets.
- **Motion Discipline**: Use GPU-composited properties (`transform`, `opacity`, `filter`) in Framer Motion; mark interactive components with `"use client"`.
- **Clean Code**: Keep components modular, avoid duplicate card markup, and pass `npm run build` + `npm run lint` after every change.
