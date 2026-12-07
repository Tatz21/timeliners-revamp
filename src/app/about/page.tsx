"use client";

import React from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal, TimecodeHUD } from "@/components/ui/MotionPrimitives";
import {
  CONTACT_INFO,
  STUDIO_WORKFLOW_SPECS,
  CLIENT_TYPES,
  STUDIO_METRICS,
} from "@/data/studio";

const PILLARS = [
  {
    num: "01",
    title: "Story-First Editing",
    desc: "We never just string clips together. Every cut follows an emotional arc built around authentic moments, pacing, and rhythm so viewers stay hooked from the first second.",
  },
  {
    num: "02",
    title: "Cinematic Color & Sound",
    desc: "Rich film-emulation grading, natural skin tones across mixed cameras, crisp dialogue mastering, and layered foley that elevates every frame.",
  },
  {
    num: "03",
    title: "Priority Turnaround",
    desc: "From 24-hour social reels to priority wedding trailers, we respect deadlines without compromising craft or rushing emotional beats.",
  },
  {
    num: "04",
    title: "Built for Every Format",
    desc: "Whether it is a 4K theatrical wedding film, a vertical 9:16 viral reel, or a corporate brand documentary, we master every export natively.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      {/* Header & Studio Story */}
      <ScrollReveal className="space-y-6">
        <TimecodeHUD />
        <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#faf8f5] sm:text-6xl">
          Where Kolkata&apos;s stories find their rhythm.
        </h1>
        <div className="grid gap-6 pt-2 text-base leading-relaxed text-white/70 sm:text-lg lg:grid-cols-2">
          <p>
            Timeliners Kolkata is an independent post-production and video
            editing studio based in Baguiati, Kolkata. Founded with a sharp
            focus on rhythm, color science, and emotional clarity, we turn raw
            camera cards into films people replay for years.
          </p>
          <p>
            From grand Bengali and Non-Bengali weddings to fast-paced Instagram
            Reels, corporate summits, and narrative short films, our team
            handles ingest, multi-cam syncing, editing, grading, and sound
            design under one roof.
          </p>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 gap-6 border-y border-white/10 py-6 sm:grid-cols-4">
          {STUDIO_METRICS.map((m) => (
            <div key={m.label}>
              <p className="font-mono text-xl font-bold text-amber-300">
                {m.value}
              </p>
              <p className="mt-1 text-xs text-white/55">{m.label}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Architectural Hairline Craft Grid */}
      <ScrollReveal className="space-y-8">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          How we approach every timeline
        </h2>
        <div className="grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.num}
              className={`space-y-3 py-8 md:px-8 ${
                idx >= 2 ? "md:border-t md:border-white/10" : ""
              } ${idx % 2 === 0 ? "md:pl-0" : ""}`}
            >
              <span className="font-mono text-xs text-amber-300">
                {pillar.num}
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/65 sm:text-base">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Who We Work With */}
      <ScrollReveal className="space-y-8">
        <div className="space-y-2">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Who we collaborate with
          </h2>
          <p className="max-w-xl text-sm text-white/60 sm:text-base">
            We work directly with families and brands, as well as behind the
            scenes for busy photography and production teams.
          </p>
        </div>

        <LiquidGlassCard className="divide-y divide-white/10 p-6 sm:p-8">
          {CLIENT_TYPES.map((client) => (
            <div
              key={client.title}
              className="grid gap-2 py-5 first:pt-0 last:pb-0 md:grid-cols-12 md:items-center"
            >
              <h3 className="font-display text-xl font-bold text-white md:col-span-4">
                {client.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/65 md:col-span-8 sm:text-base">
                {client.detail}
              </p>
            </div>
          ))}
        </LiquidGlassCard>
      </ScrollReveal>

      {/* Technical Pipeline */}
      <ScrollReveal className="space-y-8">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Inside our post-production pipeline
        </h2>
        <div className="grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
          {STUDIO_WORKFLOW_SPECS.map((spec, idx) => (
            <div
              key={spec.title}
              className={`space-y-2 py-7 md:px-8 ${
                idx >= 2 ? "md:border-t md:border-white/10" : ""
              } ${idx % 2 === 0 ? "md:pl-0" : ""}`}
            >
              <h3 className="font-display text-xl font-bold text-white">
                {spec.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/65 sm:text-base">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Studio Base Liquid Glass Sheet */}
      <ScrollReveal>
        <LiquidGlassCard className="p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-300">
                <MapPin className="h-4 w-4" />
                <span>Baguiati Studio</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Drop footage. Review cuts. Grab a coffee.
              </h2>
              <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                {CONTACT_INFO.address}{" "}
                <span className="font-mono text-amber-300">
                  {CONTACT_INFO.addressNote}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <MagneticButton href="/pricing" variant="amber" size="md">
                <span>See Pricing</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="/contact" variant="glass" size="md">
                <span>Contact Us</span>
              </MagneticButton>
            </div>
          </div>
        </LiquidGlassCard>
      </ScrollReveal>
    </div>
  );
}
