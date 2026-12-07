import type { Metadata } from "next";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Service terms, revision policy, and delivery guidelines for Timeliners Kolkata.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <LiquidGlassCard className="space-y-6 p-7 sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
          Terms of Service
        </h1>
        <p className="text-xs font-mono text-white/50">
          Last updated: December 2026
        </p>

        <section className="space-y-2 text-sm leading-relaxed text-white/75 sm:text-base">
          <h2 className="font-display text-xl font-bold text-white">
            1. Scope &amp; Deliverables
          </h2>
          <p>
            Every editing package includes the specific deliverables, durations,
            and up to 2 structured revision rounds as agreed at booking.
            Additional major re-edits outside the initial brief may incur an
            extra fee.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-white/75 sm:text-base">
          <h2 className="font-display text-xl font-bold text-white">
            2. Footage Handover &amp; Turnaround
          </h2>
          <p>
            Turnaround timelines begin once all required raw footage, music
            preferences, and project notes are received via cloud link or
            physical drive drop-off at our Baguiati studio.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-white/75 sm:text-base">
          <h2 className="font-display text-xl font-bold text-white">
            3. Ownership
          </h2>
          <p>
            Upon full payment, clients retain full rights to their final
            delivered video exports.
          </p>
        </section>
      </LiquidGlassCard>
    </div>
  );
}
