"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const partners = [
  { name: "Action TESA", sub: "Hardware Solutions" },
  { name: "Skydecor", sub: "Surface & Laminates" },
  { name: "Saint-Gobain", sub: "Glass & Gypsum" },
  { name: "Rehau", sub: "UPVC & PVC Edging" },
  { name: "Philips", sub: "Lighting Systems" },
  { name: "Paré", sub: "Premium Fittings" },
];

export default function Partners() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-20 bg-[#1E1C1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#B8965A]/60" />
            <span
              className="text-[10px] tracking-[0.3em] uppercase text-[#B8965A]"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
            >
              Trusted Partners
            </span>
            <div className="w-8 h-px bg-[#B8965A]/60" />
          </div>
          <h2
            className="text-4xl lg:text-5xl text-[#F5F0E8]"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
          >
            Our Trusted Partners
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col items-center justify-center gap-2 border border-[#35322E] hover:border-[#B8965A]/50 p-6 transition-all duration-400 hover:bg-[#2A2725]"
            >
              <span
                className="text-base text-[#F5F0E8] group-hover:text-[#D4B07A] transition-colors duration-300 text-center leading-tight"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400, fontSize: "1.1rem" }}
              >
                {p.name}
              </span>
              <span
                className="text-[9px] tracking-[0.15em] uppercase text-[#6B6560] group-hover:text-[#A8A39B] transition-colors"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
              >
                {p.sub}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
