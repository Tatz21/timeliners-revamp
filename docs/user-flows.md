# User Flows — Timeliners Kolkata

## 1. Package Discovery & WhatsApp Booking Flow
1. User lands on `/` and views Hero + *What We Edit* bento cards.
2. User clicks **Explore Packages** (Hero) or **View Pricing** (CTA) → navigates to `/pricing`.
3. User clicks category filter pill (`All Packages`, `Wedding Packages`, `Reels Editing`, `Corporate`, `Commercial`).
4. Framer Motion `layoutId` pill glides to the active tab and animates the package cards into view.
5. User selects a package (e.g., `Bengali Wedding — Full Video + Trailer ₹6,500`) and clicks **Book**.
6. Browser opens `https://wa.me/919330346178?text=...` with a pre-filled message containing the exact package name and price.

## 2. Studio Inquiry Form Flow (`/contact`)
1. User navigates to `/contact` via header or footer.
2. User reviews direct channels (WhatsApp Fastest!, Call `+91 93303 46178`, Emails, Baguiati address, Working Hours).
3. User fills out **Send a Quick Project Brief** (`Your Name`, `Phone / WhatsApp`, `Project Category`, `Project Details`).
4. On submit, the app encodes the form fields into a structured WhatsApp message and opens `wa.me/919330346178`, displaying an inline confirmation indicator.

## 3. Mobile Navigation Flow
1. On viewports `< 768px`, desktop nav links collapse into a single hamburger toggle inside the floating `LiquidNavbar`.
2. Tapping the toggle animates open the Liquid Glass mobile drawer with staggered link reveals and a full-width `WhatsApp (Fastest!)` CTA.
3. Selecting any route closes the drawer and navigates cleanly.
