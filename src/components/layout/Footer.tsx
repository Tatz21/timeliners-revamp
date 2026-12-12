"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 mt-28 border-t border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-baseline gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                Timeliners
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-300">
                Kolkata
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/55">
              Cinematic wedding films, viral reels, event coverage, and narrative
              post-production crafted in Baguiati, Kolkata.
            </p>
            <a
              href="https://wa.me/919330346178"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200 transition-colors"
            >
              <span>WhatsApp (Fastest!)</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Studio
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="break-all">
                <a
                  href="mailto:thetimelinerskolkata@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  thetimelinerskolkata@gmail.com
                </a>
              </li>
              <li className="break-all">
                <a
                  href="mailto:business@thetimelinerskolkata.com"
                  className="hover:text-white transition-colors"
                >
                  business@thetimelinerskolkata.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919330346178"
                  className="font-mono text-amber-300 hover:text-amber-200 transition-colors"
                >
                  +91 93303 46178
                </a>
              </li>
              <li className="pt-1 text-xs leading-relaxed text-white/50">
                Ganapati Garden, Hatiara Rd, Nabapally, Zarda Bagan, Jyangra,
                Baguiati, Kolkata, West Bengal - 700159
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Working Hours
            </h3>
            <div className="space-y-2.5 text-xs text-white/70">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Mon - Fri</span>
                <span className="font-mono text-white">10:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Saturday</span>
                <span className="font-mono text-white">10:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-mono text-amber-300">By Appointment Only</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© 2026 Timeliners Kolkata. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap XML
            </a>
            <a href="/robots.txt" className="hover:text-white transition-colors">
              Robots TXT
            </a>
            <a href="/llms.txt" className="hover:text-white transition-colors">
              LLMs TXT
            </a>
          </div>
          <p className="font-mono tracking-wider">BAGUIATI, KOLKATA • 24FPS</p>
        </div>
      </div>
    </footer>
  );
}
