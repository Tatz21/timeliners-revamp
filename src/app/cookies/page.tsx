import type { Metadata } from "next";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How Timeliners Kolkata uses essential storage and optional analytics cookies.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <LiquidGlassCard className="space-y-6 p-7 sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
          Cookie Policy
        </h1>
        <p className="text-xs font-mono text-white/50">
          Last updated: December 2026
        </p>

        <section className="space-y-2 text-sm leading-relaxed text-white/75 sm:text-base">
          <h2 className="font-display text-xl font-bold text-white">
            1. Essential Storage
          </h2>
          <p>
            We store your cookie consent choice locally in your browser so you
            are not prompted repeatedly on every page visit.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-white/75 sm:text-base">
          <h2 className="font-display text-xl font-bold text-white">
            2. Analytics &amp; Preferences
          </h2>
          <p>
            Optional performance or analytics cookies are never activated
            without your consent. You can clear browser storage at any time to
            reset your preference.
          </p>
        </section>
      </LiquidGlassCard>
    </div>
  );
}
