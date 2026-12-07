# Tech Stack & Architecture — Timeliners Kolkata

## Locked Technology Stack
- **Framework**: Next.js `16.5.1` (App Router, `src/` directory, TypeScript)
- **UI Library**: React `19.3.1`
- **Styling**: Tailwind CSS `4.3.3` (`@import "tailwindcss";` + custom `.liquid-glass` utilities in `src/app/globals.css`)
- **Animations**: `framer-motion` (`^15.0.1`)
- **Icons**: `lucide-react` (`^1.88.0`)
- **Class Utilities**: `clsx` (`^2.1.1`) + `tailwind-merge` (`^3.7.3`) via `src/lib/utils.ts`
- **Linting & Type Checking**: ESLint `eslint-config-next` + TypeScript `^5`
- **Recommended Hosting**: Vercel (zero-config Next.js App Router deployment)
