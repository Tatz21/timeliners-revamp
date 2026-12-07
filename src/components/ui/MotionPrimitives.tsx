"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const offsetMap = {
    up: { y: 28, x: 0 },
    down: { y: -28, x: 0 },
    left: { x: 28, y: 0 },
    right: { x: -28, y: 0 },
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        filter: "blur(8px)",
        ...offsetMap[direction],
      }}
      whileInView={{
        opacity: 1,
        filter: "blur(0px)",
        x: 0,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.97, filter: "blur(6px)" },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TimecodeHUD({ className }: { className?: string }) {
  const [frames, setFrames] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setFrames((prev) => (prev + 1) % (24 * 60 * 60));
    }, 42);
    return () => clearInterval(id);
  }, []);

  const ff = String(frames % 24).padStart(2, "0");
  const totalSec = Math.floor(frames / 24);
  const ss = String(totalSec % 60).padStart(2, "0");
  const mm = String(Math.floor(totalSec / 60) % 60).padStart(2, "0");

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full liquid-glass-pill px-3.5 py-1.5 font-mono text-[11px] tracking-widest text-white/80",
        className
      )}
    >
      <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse shadow-[0_0_10px_#f43f5e]" />
      <span>REC</span>
      <span className="text-white/40">|</span>
      <span className="text-amber-300">00:{mm}:{ss}:{ff}</span>
    </div>
  );
}

export function KineticMarquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative w-full overflow-hidden border-y border-white/10 bg-white/[0.02] py-4 backdrop-blur-md">
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
      >
        {doubled.map((item, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-white/65">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400/70" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
