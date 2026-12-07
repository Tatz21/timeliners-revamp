"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Sparkles,
  Zap,
  Clapperboard,
  ChevronDown,
  Check,
} from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroEditorAvatar } from "@/components/ui/HeroEditorAvatar";
import {
  ScrollReveal,
  TimecodeHUD,
  KineticMarquee,
} from "@/components/ui/MotionPrimitives";
import {
  SERVICES,
  PROCESS_STEPS,
  STUDIO_METRICS,
  WHY_US_FEATURES,
  FAQS,
  CONTACT_INFO,
} from "@/data/studio";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  weddings: <Heart className="h-5 w-5 text-amber-300" />,
  events: <Sparkles className="h-5 w-5 text-indigo-300" />,
  reels: <Zap className="h-5 w-5 text-cyan-300" />,
  films: <Clapperboard className="h-5 w-5 text-rose-300" />,
};

export default function HomePage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeService = SERVICES[activeServiceIdx];
  const activeStep = PROCESS_STEPS[activeStepIdx];

  return (
    <div className="flex flex-col gap-24 pb-16">
      {/* HERO SECTION */}
      <section className="relative mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <TimecodeHUD />
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white/75">
                Baguiati, Kolkata
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-extrabold leading-[1.01] tracking-[-0.03em] text-[#faf8f5] sm:text-6xl lg:text-[4.65rem]"
            >
              We cut raw footage into cinema.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
            >
              Timeliners Kolkata is an independent post-production and video
              editing studio crafting timeless Bengali and Non-Bengali wedding
              films, high-retention social reels, corporate event coverage, and
              narrative cinema with priority turnaround.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="/pricing" variant="amber" size="lg">
                <span>View Pricing</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href={CONTACT_INFO.whatsappUrl}
                external
                variant="glass"
                size="lg"
              >
                <span>WhatsApp Studio</span>
                <ArrowUpRight className="h-4 w-4 text-emerald-300" />
              </MagneticButton>
            </motion.div>

            {/* Studio Spec Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4"
            >
              {STUDIO_METRICS.map((m) => (
                <div key={m.label}>
                  <p className="font-mono text-sm font-semibold text-white sm:text-base">
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-xs text-white/50">{m.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: 3D-Tilted Editor Avatar & PC Workstation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <HeroEditorAvatar />
          </motion.div>
        </div>
      </section>

      {/* KINETIC MARQUEE */}
      <KineticMarquee
        items={[
          "WEDDING FILMS",
          "EVENTS & AFTERMOVIES",
          "VIRAL REELS",
          "NARRATIVE FILMS",
          "10-BIT COLOR GRADING",
          "SOUND DESIGN & FOLEY",
          "PRIORITY DELIVERY",
          "TIMELINERS KOLKATA",
        ]}
      />

      {/* WHAT WE EDIT: INTERACTIVE SPLIT LIQUID GLASS SHOWCASE */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              What we edit
            </h2>
            <p className="max-w-lg text-sm text-white/60 sm:text-base">
              Hover or select any category to explore deliverables, pacing style,
              and post-production depth.
            </p>
          </div>
          <MagneticButton href="/pricing" variant="glass" size="sm">
            <span>Compare All Packages</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </ScrollReveal>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Hairline-Divided Interactive List */}
          <div className="flex flex-col justify-between divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeServiceIdx;
              return (
                <button
                  key={service.id}
                  type="button"
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  onClick={() => setActiveServiceIdx(idx)}
                  className={cn(
                    "group flex items-center justify-between py-6 text-left transition-all duration-300 cursor-pointer",
                    isSelected ? "px-4 bg-white/[0.03]" : "px-1 hover:px-3"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-white/40">
                      0{idx + 1}
                    </span>
                    <div>
                      <span
                        className={cn(
                          "block font-display text-2xl font-bold transition-colors sm:text-3xl",
                          isSelected
                            ? "text-white"
                            : "text-white/45 group-hover:text-white/80"
                        )}
                      >
                        {service.title}
                      </span>
                      <span className="block text-xs text-white/45">
                        {service.tagline}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={cn(
                      "h-5 w-5 transition-all duration-300",
                      isSelected
                        ? "translate-x-0 text-amber-300 opacity-100"
                        : "-translate-x-2 text-white/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Single Floating Liquid Glass Prism Panel */}
          <div className="lg:col-span-7">
            <LiquidGlassCard
              spotlightColor={activeService.accent}
              className="h-full p-8 sm:p-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between gap-7"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06]">
                        {SERVICE_ICONS[activeService.id]}
                      </div>
                      <span className="font-mono text-xs text-white/45">
                        {activeService.timecode}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-3xl font-bold text-white">
                        {activeService.title}
                      </h3>
                      <p className="text-sm font-medium text-amber-300">
                        {activeService.tagline}
                      </p>
                    </div>

                    <p className="text-base leading-relaxed text-white/85">
                      {activeService.description}
                    </p>
                    <p className="text-sm leading-relaxed text-white/60">
                      {activeService.extendedNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <div className="flex flex-wrap gap-2">
                      {activeService.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <MagneticButton href="/pricing" variant="amber" size="sm">
                      <span>See Rates</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </LiquidGlassCard>
          </div>
        </div>
      </section>

      {/* OUR PROCESS: UNIFIED LIQUID GLASS TIMELINE SCRUBBER */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Our process
            </h2>
            <p className="max-w-xl text-sm text-white/60 sm:text-base">
              A structured four-stage post-production workflow designed so your
              footage never gets lost in delays or endless back-and-forth.
            </p>
          </div>
        </ScrollReveal>

        <LiquidGlassCard className="p-6 sm:p-10">
          {/* Interactive Timeline Step Selector */}
          <div className="grid grid-cols-2 gap-3 border-b border-white/10 pb-6 sm:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeStepIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={cn(
                    "relative rounded-xl px-4 py-3 text-left transition-colors cursor-pointer",
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/50 hover:bg-white/[0.04] hover:text-white/80"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="process-active-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-amber-300"
                    />
                  )}
                  <span className="block font-mono text-[11px] text-amber-300/90">
                    {item.step} • {item.duration}
                  </span>
                  <span className="mt-1 block font-display text-sm font-bold sm:text-base">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid items-center gap-6 md:grid-cols-12"
            >
              <div className="md:col-span-3">
                <span className="font-display text-6xl font-extrabold text-white/15 sm:text-7xl">
                  {activeStep.step}
                </span>
              </div>
              <div className="space-y-3 md:col-span-9">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeStep.title}
                </h3>
                <p className="max-w-2xl text-base leading-relaxed text-white/70">
                  {activeStep.description}
                </p>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-amber-300">
                  <Check className="h-3.5 w-3.5" />
                  <span>Deliverable: {activeStep.deliverable}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </LiquidGlassCard>
      </section>

      {/* WHY TIMELINERS KOLKATA (HAIRLINE ARCHITECTURAL GRID) */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10 space-y-2">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Why studios &amp; couples choose us
          </h2>
          <p className="max-w-xl text-sm text-white/60 sm:text-base">
            Every cut combines editorial instinct with disciplined technical
            post-production.
          </p>
        </ScrollReveal>

        <div className="grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
          {WHY_US_FEATURES.map((feat, idx) => (
            <div
              key={feat.title}
              className={cn(
                "space-y-2.5 py-8 md:px-8",
                idx >= 2 && "md:border-t md:border-white/10",
                idx % 2 === 0 && "md:pl-0"
              )}
            >
              <span className="font-mono text-xs text-amber-300">
                0{idx + 1}
              </span>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {feat.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/65 sm:text-base">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (LIQUID GLASS ACCORDION) */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10 space-y-2">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Common questions
          </h2>
          <p className="max-w-xl text-sm text-white/60 sm:text-base">
            Everything you need to know about sending footage, revisions, and
            turnaround times.
          </p>
        </ScrollReveal>

        <LiquidGlassCard className="divide-y divide-white/10 px-6 sm:px-8">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-bold text-white sm:text-lg">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-white/60 transition-transform duration-300",
                      isOpen && "rotate-180 text-amber-300"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </LiquidGlassCard>
      </section>

      {/* BOTTOM STUDIO CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <LiquidGlassCard className="p-8 sm:p-12">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="space-y-3">
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Transparent rates. Priority delivery.
                </h2>
                <p className="max-w-xl text-base text-white/65">
                  Explore our Bengali and Non-Bengali wedding packages, reels,
                  corporate, and commercial pricing, or message us on WhatsApp
                  for custom timelines.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <MagneticButton href="/pricing" variant="amber" size="lg">
                  <span>Explore Packages</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton href="/contact" variant="glass" size="lg">
                  <span>Book Studio Visit</span>
                </MagneticButton>
              </div>
            </div>
          </LiquidGlassCard>
        </ScrollReveal>
      </section>
    </div>
  );
}
