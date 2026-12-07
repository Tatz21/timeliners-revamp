# External Services & API Integrations — Timeliners Kolkata

## 1. Active Integrations (v1)
- **WhatsApp Click-to-Chat (`wa.me`)**:
  - Endpoint: `https://wa.me/919330346178?text=<URL_ENCODED_MESSAGE>`
  - Used in: `LiquidNavbar`, `Footer`, Hero CTA, every `/pricing` package **Book** button (`getWhatsAppBookingLink`), and `/contact` Quick Project Brief form.
- **Direct Email (`mailto:`) & Phone (`tel:`)**:
  - Emails: `thetimelinerskolkata@gmail.com`, `business@thetimelinerskolkata.com`
  - Phone: `tel:+919330346178`

## 2. Planned Future Integrations (Optional v2)
- **Resend / Nodemailer**: Server Action (`POST /api/contact`) to email project briefs directly to `business@thetimelinerskolkata.com` in addition to WhatsApp.
- **Google Analytics 4 / Vercel Analytics**: Track `/pricing` category tab clicks and WhatsApp booking conversions.
- **Mux / YouTube / Vimeo**: Video streaming embeds when `/portfolio` is populated.
