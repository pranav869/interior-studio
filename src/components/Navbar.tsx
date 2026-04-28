"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed left-0 right-0 z-50 transition-all duration-700 top-[33px] ${
          scrolled
            ? "bg-white/90 dark:bg-[#1A1917]/92 backdrop-blur-2xl border-b border-black/[0.06] dark:border-white/[0.06] py-3 shadow-[0_4px_40px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_40px_rgba(0,0,0,0.35)]"
            : "bg-white/0 backdrop-blur-sm border-b border-white/10 py-5"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a
            href="#"
            className={`text-2xl tracking-[0.2em] transition-colors duration-500 ${scrolled ? "text-[#1E1C1A] dark:text-[#F5F0E8]" : "text-white"}`}
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
          >
            <span className="flex flex-col leading-none">
              <span className="text-xl tracking-[0.25em]" style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}>D2B</span>
              <span className="text-[8px] tracking-[0.3em]" style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}>INTERIORS STUDIO</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`group relative text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                  scrolled
                    ? "text-[#6B6560] dark:text-[#A8A39B] hover:text-[#B8965A] dark:hover:text-[#C9A96E]"
                    : "text-white/70 hover:text-white"
                }`}
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#B8965A] group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={`p-2 transition-colors duration-300 hover:text-[#B8965A] dark:hover:text-[#C9A96E] ${
                  scrolled ? "text-[#6B6560] dark:text-[#A8A39B]" : "text-white/60 hover:text-white"
                }`}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            )}

            <a
              href="#contact"
              className={`hidden lg:inline-flex items-center px-6 py-2.5 text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                scrolled
                  ? "border border-[#B8965A] text-[#B8965A] dark:text-[#C9A96E] dark:border-[#C9A96E] hover:bg-[#B8965A] hover:text-white hover:shadow-[0_4px_20px_rgba(184,150,90,0.35)] dark:hover:bg-[#C9A96E] dark:hover:text-[#1A1917]"
                  : "border border-white/50 text-white hover:border-white hover:bg-white/10 hover:shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
              }`}
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
            >
              Book Free Quote
            </a>

            <button
              className={`lg:hidden p-2 transition-colors ${scrolled ? "text-[#6B6560] dark:text-[#A8A39B]" : "text-white/70"}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#FAF8F5] dark:bg-[#1A1917] flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-4xl text-[#1E1C1A] dark:text-[#F5F0E8] hover:text-[#B8965A] dark:hover:text-[#C9A96E] transition-colors"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 px-8 py-3 border border-[#B8965A] text-[#B8965A] text-sm tracking-[0.15em] uppercase hover:bg-[#B8965A] hover:text-white transition-all duration-300"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Book Free Quote
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
