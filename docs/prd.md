# Product Requirements Document (PRD) — Timeliners Kolkata

## 1. Product Vision
**Timeliners Kolkata** is a modern, high-craft web presence for a video editing and post-production studio in Baguiati, Kolkata. The site pairs an edgy **Liquid Glass** visual language with cinema-timeline micro-interactions to convert wedding clients, creators, event organizers, and commercial brands into booked editing projects via instant WhatsApp and email channels.

## 2. Target Audience
- **Wedding Couples & Families**: Bengali and Non-Bengali weddings seeking full videos, cinematic trailers, highlights, and 4-reel event bundles with priority delivery.
- **Creators & Influencers**: Instagram Reels and YouTube Shorts creators needing 1–2 minute retention-focused edits.
- **Corporate & Event Teams**: Companies hosting summits, birthdays, or anniversaries needing full coverage + social reels.
- **Commercial Brands**: Businesses needing 1–2 minute ad reels and full brand films.

## 3. Core Features
1. **Kinetic Home Experience (`/`)**: Hero with live `REC` timecode HUD, animated timeline monitor, What We Edit bento cards (Weddings, Events, Reels, Films), and 4-step Our Process pipeline.
2. **About Studio (`/about`)**: Studio philosophy, craft pillars, and Baguiati studio base.
3. **Interactive Pricing (`/pricing`)**: Filterable categories (Weddings, Reels Editing, Corporate, Commercial), Bengali vs. Non-Bengali Wedding comparison with `Priority Delivery` badges, and pre-filled WhatsApp booking buttons.
4. **Portfolio Shell (`/portfolio`)**: Intentionally blank canvas ready for future video showcase embeds.
5. **Contact & Brief Desk (`/contact`)**: Emails, phone, WhatsApp (Fastest!), Baguiati address, working hours, and an interactive WhatsApp project brief form.

## 4. Explicit Non-Goals
- No client login, user accounts, or payment gateway checkout in v1 (bookings route directly to WhatsApp/email).
- No fake or placeholder portfolio videos on `/portfolio` (kept intentionally blank per studio owner direction).
- No heavy CMS backend in v1; studio copy and rates live in `src/data/studio.ts`.
