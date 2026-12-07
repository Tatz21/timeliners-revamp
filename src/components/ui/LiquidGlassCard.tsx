"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  hoverLift?: boolean;
  onClick?: () => void;
}

export function LiquidGlassCard({
  children,
  className,
  spotlightColor = "rgba(255, 255, 255, 0.08)",
  hoverLift = false,
  onClick,
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={
        hoverLift
          ? {
              y: -3,
              transition: { type: "spring", stiffness: 320, damping: 26 },
            }
          : undefined
      }
      className={cn(
        "relative overflow-hidden rounded-2xl liquid-glass transition-colors duration-300",
        className
      )}
    >
      {/* Mouse-Tracking Optical Refraction Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(640px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 45%)`,
        }}
      />

      {/* Top Specular Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
