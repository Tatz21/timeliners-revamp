import type { Metadata } from "next";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Timeliners Kolkata handles client footage, contact details, and project privacy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <LiquidGlassCard className="space-y-6 p-7 sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-white/50">
          Last updated: December 2026
        </p>

        <section className="space-y-2 text-sm leading-relaxed text-white/75 sm:text-base">
          <h2 className="font-display text-xl font-bold text-white">
            1. Information We Collect
          </h2>
          <p>
            When you contact Timeliners Kolkata via WhatsApp, email, phone, or
            our project brief form, we collect only the details you share such
            as your name, phone number, email address, and project notes.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-white/75 sm:text-base">
          <h2 className="font-display text-xl font-bold text-white">
            2. Raw Footage &amp; Media Confidentiality
          </h2>
          <p>
            All wedding, event, corporate, and commercial raw footage shared
            with us via cloud links or physical drives is kept strictly
            confidential. We never publish, share, or resell client footage
            without explicit written permission.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-white/75 sm:text-base">
          <h2 className="font-display text-xl font-bold text-white">
            3. Contact Us About Privacy
          </h2>
          <p>
            For any data deletion or privacy requests, email{" "}
            <a
              href="mailto:thetimelinerskolkata@gmail.com"
              className="text-amber-300 underline"
            >
              thetimelinerskolkata@gmail.com
            </a>
            .
          </p>
        </section>
      </LiquidGlassCard>
    </div>
  );
}
