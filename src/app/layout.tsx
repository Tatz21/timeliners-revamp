import type { Metadata } from "next";
import "./globals.css";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { LiquidNavbar } from "@/components/layout/LiquidNavbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://thetimelinerskolkata.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Timeliners Kolkata | Video Editing & Post-Production Studio",
    template: "%s | Timeliners Kolkata",
  },
  description:
    "Post-production and video editing studio in Baguiati, Kolkata. Cinematic wedding films, corporate events, viral reels, and narrative films with priority delivery.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Timeliners Kolkata",
    title: "Timeliners Kolkata | Video Editing & Post-Production Studio",
    description:
      "Cinematic wedding films, viral reels, event coverage, and narrative post-production crafted in Baguiati, Kolkata.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Timeliners Kolkata | Video Editing & Post-Production Studio",
    description:
      "Cinematic wedding films, viral reels, event coverage, and narrative post-production crafted in Baguiati, Kolkata.",
  },
};

const LOCAL_BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Timeliners Kolkata",
  url: SITE_URL,
  telephone: "+91-93303-46178",
  email: "thetimelinerskolkata@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Ganapati Garden, Hatiara Rd, Nabapally, Zarda Bagan, Jyangra, Baguiati",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700159",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "18:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_JSONLD),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="relative min-h-full flex flex-col bg-[#050507] text-[#faf8f5] selection:bg-amber-400/30 selection:text-white"
      >
        <AmbientBackground />
        <LiquidNavbar />
        <main className="relative z-10 flex-1 pt-28">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
