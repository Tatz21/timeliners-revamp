"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "timeliners_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) {
          setVisible(true);
        }
      } catch {
        // ignore storage errors
      }
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const handleChoice = (choice: "all" | "essential") => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 right-4 left-4 z-50 mx-auto max-w-md rounded-2xl liquid-glass p-5 sm:left-auto"
        >
          <div className="flex items-start gap-3">
            <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div className="space-y-3">
              <p className="text-xs leading-relaxed text-white/80">
                We use essential cookies to keep this site fast and reliable.
                Non-essential analytics only run if you accept all cookies. Read
                our{" "}
                <Link
                  href="/cookies"
                  className="underline text-amber-300 hover:text-amber-200"
                >
                  Cookie Policy
                </Link>
                .
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleChoice("all")}
                  className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black transition-transform hover:scale-[1.03] cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice("essential")}
                  className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/85 hover:bg-white/10 cursor-pointer"
                >
                  Essential Only
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
