"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw, Home } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[65vh] w-full max-w-3xl items-center justify-center px-4 py-16">
      <LiquidGlassCard className="w-full p-8 text-center sm:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-rose-300">
          500 Server Error
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">
          Something went off-script.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-white/65">
          An unexpected error interrupted this page. Try reloading the view or
          return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.03] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </LiquidGlassCard>
    </div>
  );
}
