"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: "primary" | "glass" | "amber" | "whatsapp";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
}

export function MagneticButton({
  children,
  href,
  external = false,
  onClick,
  variant = "primary",
  size = "md",
  className,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - centerX) * 0.16,
      y: (e.clientY - centerY) * 0.16,
    });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 text-white shadow-[0_0_30px_-5px_rgba(139,92,246,0.65)] border border-white/25 hover:shadow-[0_0_45px_-5px_rgba(139,92,246,0.85)]",
    glass:
      "liquid-glass-pill text-white hover:bg-white/12 hover:border-white/30",
    amber:
      "bg-gradient-to-r from-amber-500 to-orange-500 text-black font-semibold shadow-[0_0_30px_-5px_rgba(245,158,11,0.55)] border border-amber-200/40",
    whatsapp:
      "bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-semibold shadow-[0_0_30px_-5px_rgba(16,185,129,0.55)] border border-emerald-200/40",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-wide transition-all duration-300 cursor-pointer select-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {/* Liquid Sheen Sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {inner}
        </a>
      );
    }
    return <Link href={href}>{inner}</Link>;
  }

  return (
    <button type={type} onClick={onClick} className="inline-flex">
      {inner}
    </button>
  );
}
