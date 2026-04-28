"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

const highlights = [
  "State-of-the-art CNC machinery",
  "In-house carpentry & fabrication",
  "Quality control at every stage",
  "Faster delivery — no third-party delays",
  "Cost savings passed directly to clients",
];

export default function ManufacturingUnit() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 bg-[#1E1C1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            ref={ref}
            className="relative aspect-[4/3] overflow-hidden"
            initial={{ opacity: 0, x: -40, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&q=80"
              alt="D2B In-house Manufacturing Unit"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span
                className="text-[10px] tracking-[0.3em] uppercase text-[#B8965A] bg-[#1E1C1A]/80 px-3 py-1.5"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                In-House Facility
              </span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40, filter: "blur(6px)" }}
            animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-[#B8965A]/60" />
              <span
                className="text-[10px] tracking-[0.3em] uppercase text-[#B8965A]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                Our Facility
              </span>
            </div>

            <h2
              className="text-4xl lg:text-5xl text-[#F5F0E8] mb-6 leading-[1.1]"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
            >
              Our Manufacturing Unit
            </h2>

            <p
              className="text-sm text-[#A8A39B] leading-[1.9] mb-10"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
            >
              Unlike most interior firms, D2B owns its manufacturing infrastructure. Our factory enables end-to-end control over quality, timeline and cost — delivering superior results at unbeatable prices.
            </p>

            <ul className="flex flex-col gap-3 mb-12">
              {highlights.map((h, i) => (
                <motion.li
                  key={h}
                  className="flex items-center gap-3 text-sm text-[#D4C9BA]"
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                >
                  <CheckCircle size={14} className="text-[#B8965A] shrink-0" />
                  {h}
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="group relative px-8 py-3.5 bg-[#B8965A] text-white text-xs tracking-[0.2em] uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_28px_rgba(184,150,90,0.5)] hover:scale-[1.02] active:scale-[0.98]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                <span className="relative z-10">Talk To Our Designer</span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#D4B07A] to-[#9E7A3E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 border border-[#B8965A]/50 text-[#B8965A] text-xs tracking-[0.2em] uppercase hover:border-[#B8965A] hover:bg-[#B8965A]/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                Get Free Quote
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
