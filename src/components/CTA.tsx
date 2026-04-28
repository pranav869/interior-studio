"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative py-36 lg:py-48 overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
        alt="Luxury interior space"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#1E1C1A]/80" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-xs tracking-[0.3em] uppercase text-[#B8965A] mb-6"
          style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
        >
          Ready to Begin?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl lg:text-7xl text-[#F5F0E8] mb-8 leading-tight"
          style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
        >
          Start Your Project Today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[#A8A39B] text-sm leading-relaxed max-w-2xl mx-auto mb-12"
          style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
        >
          Every great space begins with a single conversation. Let us understand your world and craft something extraordinary together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#contact"
            className="group relative px-12 py-4 bg-[#B8965A] text-white text-xs tracking-[0.2em] uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(184,150,90,0.6)] hover:scale-[1.03] active:scale-[0.98]"
            style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
          >
            <span className="relative z-10">Get in Touch</span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#D4B07A] to-[#9E7A3E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="tel:+919876543210"
            className="px-12 py-4 border border-white/40 text-white/80 text-xs tracking-[0.2em] uppercase hover:border-white hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
          >
            Call +91 98765 43210
          </a>
        </motion.div>
      </div>
    </section>
  );
}
