# Environment Variables & Local Setup — Timeliners Kolkata

## 1. Local Setup
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

## 2. Environment Variables (`.env.local`)
No secret keys are required to run v1 of the website. If you add optional Phase 2 services, configure `.env.local` (never commit `.env.local` to Git):

```env
# Optional: Public Site URL for canonical metadata
NEXT_PUBLIC_SITE_URL=https://thetimelinerskolkata.com

# Optional v2: Resend Email API for server-side contact form
# RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxx

# Optional v2: Google Analytics
# NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```
