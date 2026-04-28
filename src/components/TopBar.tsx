"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";

const announcements = [
  "✨ Free Design Consultation — Book Today!",
  "🎁 Get a Free Quote Today — Zero Obligation",
  "☀️ Special Summer Offer — Upto 25% Off on All Projects",
  "🎊 Book Today & Win a Chance for Free Gifts",
];

const headerLinks = ["Become Our Partner", "Customer Login", "Price Calculator"];

export default function TopBar() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % announcements.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-[#1E1C1A] border-b border-[#35322E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-4">
        <a
          href="tel:+919363419550"
          className="hidden md:flex items-center gap-1.5 text-[10px] tracking-[0.15em] text-[#B8965A] hover:text-[#D4B07A] transition-colors shrink-0"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          <Phone size={10} />
          +91 93634 19550
        </a>

        <div className="flex-1 flex items-center justify-center overflow-hidden h-5">
          <AnimatePresence mode="wait">
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="text-[10px] tracking-[0.18em] text-white/65 text-center whitespace-nowrap"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
            >
              {announcements[current]}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="hidden lg:flex items-center gap-5 shrink-0">
          {headerLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-[10px] tracking-[0.1em] text-white/40 hover:text-[#B8965A] transition-colors whitespace-nowrap"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {link}
            </a>
          ))}
        </div>

        <button
          onClick={() => setVisible(false)}
          className="ml-2 text-white/30 hover:text-white/70 transition-colors shrink-0"
          aria-label="Close"
        >
          <X size={12} />
        </button>
      </div>
    </div>
  );
}
