"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

export default function PartnerTestimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 bg-[#F2EDE4] dark:bg-[#1F1D1B]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#B8965A]" />
            <span
              className="text-[10px] tracking-[0.3em] uppercase text-[#B8965A]"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
            >
              Partner Success Stories
            </span>
            <div className="w-8 h-px bg-[#B8965A]" />
          </div>
          <h2
            className="text-4xl lg:text-5xl text-[#1E1C1A] dark:text-[#F5F0E8]"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
          >
            Hear from Our Partner
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-white dark:bg-[#1E1C1A] p-10 md:p-16 shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
        >
          {/* Gold top border */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#B8965A] to-transparent" />

          <Quote
            size={40}
            className="text-[#B8965A]/25 mb-8"
            strokeWidth={1}
          />

          <blockquote
            className="text-xl md:text-2xl text-[#1E1C1A] dark:text-[#F5F0E8] leading-[1.7] mb-10"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400, fontStyle: "italic" }}
          >
            "Launching D2B Interiors in Tenkasi gave us the advantage of an established brand and professional execution framework. The marketing support and standardized systems helped educate clients and build confidence in turnkey interiors. Today, we are executing quality projects while steadily expanding our presence in the region."
          </blockquote>

          <div className="flex items-center gap-5">
            <div className="w-12 h-12 bg-[#B8965A]/15 flex items-center justify-center shrink-0">
              <span
                className="text-lg text-[#B8965A]"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
              >
                VV
              </span>
            </div>
            <div>
              <p
                className="text-sm text-[#1E1C1A] dark:text-[#F5F0E8]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 500 }}
              >
                Vijay Venkatesh KG
              </p>
              <p
                className="text-xs text-[#B8965A] tracking-[0.1em]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
              >
                D2B Partner — Tenkasi
              </p>
            </div>

            <div className="ml-auto hidden sm:flex flex-col items-end gap-1">
              <p
                className="text-[10px] tracking-[0.2em] uppercase text-[#6B6560] dark:text-[#A8A39B]"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Interested in Partnering?
              </p>
              <a
                href="#contact"
                className="text-xs text-[#B8965A] hover:text-[#D4B07A] transition-colors underline underline-offset-4"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                Become Our Partner →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
