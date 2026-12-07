"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Zap, Check, MessageCircle } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal, TimecodeHUD } from "@/components/ui/MotionPrimitives";
import {
  BENGALI_WEDDING_PACKAGES,
  NON_BENGALI_WEDDING_PACKAGES,
  REELS_PACKAGES,
  CORPORATE_PACKAGES,
  COMMERCIAL_PACKAGES,
  INCLUDED_IN_EVERY_EDIT,
  CONTACT_INFO,
  PricingPackage,
  getWhatsAppBookingLink,
} from "@/data/studio";
import { cn } from "@/lib/utils";

type CategoryKey = "all" | "weddings" | "reels" | "corporate" | "commercial";

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "all", label: "All Packages" },
  { key: "weddings", label: "Wedding Packages" },
  { key: "reels", label: "Reels Editing" },
  { key: "corporate", label: "Corporate" },
  { key: "commercial", label: "Commercial" },
];

function PackageRow({
  pkg,
  categoryLabel,
}: {
  pkg: PricingPackage;
  categoryLabel: string;
}) {
  return (
    <div className="group flex flex-col justify-between gap-3 border-b border-white/10 py-4 last:border-b-0 sm:flex-row sm:items-center transition-colors hover:bg-white/[0.02] sm:px-2 rounded-lg">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-sm font-semibold text-white sm:text-base">
            {pkg.name}
          </span>
          {pkg.popular && (
            <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300 border border-amber-400/25">
              Popular
            </span>
          )}
        </div>
        {pkg.note && (
          <p className="text-xs leading-relaxed text-white/55">{pkg.note}</p>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-5 sm:justify-end">
        <span className="font-mono text-lg font-bold tabular-nums text-white sm:text-xl">
          {pkg.price}
        </span>
        <a
          href={getWhatsAppBookingLink(`${categoryLabel}: ${pkg.name}`, pkg.price)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-white/85 transition-all hover:bg-white hover:text-black"
        >
          <span>Book</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState<CategoryKey>("all");

  const showWeddings = activeTab === "all" || activeTab === "weddings";
  const showReels = activeTab === "all" || activeTab === "reels";
  const showCorporate = activeTab === "all" || activeTab === "corporate";
  const showCommercial = activeTab === "all" || activeTab === "commercial";

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      {/* Header */}
      <ScrollReveal className="space-y-5">
        <TimecodeHUD />
        <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#faf8f5] sm:text-6xl">
          Packages &amp; pricing.
        </h1>
        <p className="max-w-2xl text-sm text-white/65 sm:text-base">
          Transparent post-production rates in INR with zero hidden fees.
          Filter by category below or tap{" "}
          <span className="text-white font-medium">Book</span> on any package
          to open an instant WhatsApp chat with our studio team.
        </p>
      </ScrollReveal>

      {/* Liquid Glass Segmented Control */}
      <div className="flex flex-wrap gap-1.5 rounded-full liquid-glass-pill p-1.5 w-fit">
        {CATEGORIES.map((cat) => {
          const isActive = activeTab === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveTab(cat.key)}
              className={cn(
                "relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm cursor-pointer",
                isActive ? "text-black font-semibold" : "text-white/65 hover:text-white"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="pricing-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Pricing Sheets */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col gap-10"
        >
          {/* WEDDING PACKAGES */}
          {showWeddings && (
            <section className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Wedding Packages
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                    <Zap className="h-3 w-3" />
                    Priority Delivery
                  </span>
                </div>
                <p className="text-xs text-white/55">
                  Tailored for multi-camera rituals, speeches, and music-synced storytelling.
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {/* Bengali Wedding Sheet */}
                <LiquidGlassCard
                  spotlightColor="rgba(245, 158, 11, 0.12)"
                  className="p-6 sm:p-8"
                >
                  <div className="mb-4 flex items-baseline justify-between border-b border-white/15 pb-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Bengali Wedding
                      </h3>
                      <p className="mt-0.5 text-xs text-white/50">
                        Ashirbaad, Gaye Holud, Biye &amp; Bou Bhaat coverage
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                      Priority Delivery
                    </span>
                  </div>
                  <div>
                    {BENGALI_WEDDING_PACKAGES.map((pkg) => (
                      <PackageRow
                        key={pkg.name}
                        pkg={pkg}
                        categoryLabel="Bengali Wedding"
                      />
                    ))}
                  </div>
                </LiquidGlassCard>

                {/* Non-Bengali Wedding Sheet */}
                <LiquidGlassCard
                  spotlightColor="rgba(99, 102, 241, 0.14)"
                  className="p-6 sm:p-8"
                >
                  <div className="mb-4 flex items-baseline justify-between border-b border-white/15 pb-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Non-Bengali Wedding
                      </h3>
                      <p className="mt-0.5 text-xs text-white/50">
                        Multi-day Haldi, Mehendi, Sangeet, Baraat &amp; Reception
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                      Priority Delivery
                    </span>
                  </div>
                  <div>
                    {NON_BENGALI_WEDDING_PACKAGES.map((pkg) => (
                      <PackageRow
                        key={pkg.name}
                        pkg={pkg}
                        categoryLabel="Non-Bengali Wedding"
                      />
                    ))}
                  </div>
                </LiquidGlassCard>
              </div>
            </section>
          )}

          {/* REELS, CORPORATE, COMMERCIAL */}
          <div className="grid gap-6 lg:grid-cols-3">
            {showReels && (
              <LiquidGlassCard
                spotlightColor="rgba(6, 182, 212, 0.12)"
                className="p-6 sm:p-8"
              >
                <div className="mb-4 border-b border-white/15 pb-4">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Reels Editing
                  </h3>
                  <p className="mt-0.5 text-xs text-white/50">
                    Instagram Reels, YouTube Shorts &amp; creator cuts
                  </p>
                </div>
                <div>
                  {REELS_PACKAGES.map((pkg) => (
                    <PackageRow
                      key={pkg.name}
                      pkg={pkg}
                      categoryLabel="Reels Editing"
                    />
                  ))}
                </div>
              </LiquidGlassCard>
            )}

            {showCorporate && (
              <LiquidGlassCard
                spotlightColor="rgba(99, 102, 241, 0.12)"
                className="p-6 sm:p-8"
              >
                <div className="mb-4 border-b border-white/15 pb-4">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Corporate
                  </h3>
                  <p className="mt-0.5 text-xs text-white/50">
                    Conferences, summits, offsites &amp; brand events
                  </p>
                </div>
                <div>
                  {CORPORATE_PACKAGES.map((pkg) => (
                    <PackageRow
                      key={pkg.name}
                      pkg={pkg}
                      categoryLabel="Corporate"
                    />
                  ))}
                </div>
              </LiquidGlassCard>
            )}

            {showCommercial && (
              <LiquidGlassCard
                spotlightColor="rgba(244, 63, 94, 0.12)"
                className="p-6 sm:p-8"
              >
                <div className="mb-4 border-b border-white/15 pb-4">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Commercial
                  </h3>
                  <p className="mt-0.5 text-xs text-white/50">
                    Product launches, ad creatives &amp; brand films
                  </p>
                </div>
                <div>
                  {COMMERCIAL_PACKAGES.map((pkg) => (
                    <PackageRow
                      key={pkg.name}
                      pkg={pkg}
                      categoryLabel="Commercial"
                    />
                  ))}
                </div>
              </LiquidGlassCard>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Included in Every Package */}
      <ScrollReveal>
        <LiquidGlassCard className="p-7 sm:p-9">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2 lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Included in every edit
              </h2>
              <p className="text-sm text-white/60">
                No matter which package you choose, our studio standards stay
                consistent across color, sound, and delivery.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {INCLUDED_IN_EVERY_EDIT.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-white/80">
                  <Check className="h-4 w-4 shrink-0 text-amber-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </LiquidGlassCard>
      </ScrollReveal>

      {/* Custom Retainer / Bulk Inquiry */}
      <ScrollReveal>
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Need a custom monthly retainer or documentary cut?
            </h3>
            <p className="text-sm text-white/60">
              Message us with your footage volume and schedule for a tailored studio quote.
            </p>
          </div>
          <MagneticButton
            href={CONTACT_INFO.whatsappUrl}
            external
            variant="whatsapp"
            size="md"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Ask for Custom Quote</span>
          </MagneticButton>
        </div>
      </ScrollReveal>
    </div>
  );
}
