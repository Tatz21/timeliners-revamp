"use client";

import React from "react";
import { motion } from "framer-motion";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050507]"
    >
      {/* Warm Tungsten Cinema Wash (Top Left) */}
      <motion.div
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 35, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-amber-500/14 blur-[160px]"
      />

      {/* Deep Anamorphic Indigo Wash (Right) */}
      <motion.div
        animate={{
          x: [0, -70, 40, 0],
          y: [0, 55, -35, 0],
          scale: [1, 0.92, 1.1, 1],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-32 top-[18%] h-[580px] w-[580px] rounded-full bg-indigo-600/18 blur-[160px]"
      />

      {/* Subtle Cool Rim Light (Bottom) */}
      <motion.div
        animate={{
          x: [0, 50, -50, 0],
          y: [0, -45, 30, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-180px] left-[25%] h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[160px]"
      />

      {/* Soft Editorial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,5,7,0.88)_100%)]" />
    </div>
  );
}
