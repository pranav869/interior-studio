"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Research",
    description:
      "We begin by deeply understanding your requirements, space dimensions, lifestyle preferences, and budget to build a strong foundation for the project.",
  },
  {
    number: "02",
    title: "Concept Design",
    description:
      "Our designers craft mood boards, spatial layouts and material palettes — translating your vision into a clear, compelling design direction.",
  },
  {
    number: "03",
    title: "Design Development",
    description:
      "Detailed 3D visualisations, working drawings, and finish specifications are refined until every element is perfect and approved.",
  },
  {
    number: "04",
    title: "Documentation & Manufacturing",
    description:
      "Final BOQs, shop drawings and production files are released to our in-house manufacturing unit for precision fabrication of all components.",
  },
  {
    number: "05",
    title: "Implementation Support",
    description:
      "Our site team manages installation, quality checks across 146 parameters, and post-installation support — ensuring a flawless 45-day move-in.",
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" className="py-28 lg:py-36 bg-[#1E1C1A] dark:bg-[#252320] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-8 h-px bg-[#B8965A]" />
            <span
              className="text-xs tracking-[0.25em] uppercase text-[#B8965A]"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
            >
              How We Work
            </span>
            <div className="w-8 h-px bg-[#B8965A]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-6xl text-[#F5F0E8]"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
          >
            Our Process
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-[#A8A39B] max-w-lg mx-auto text-sm leading-relaxed"
            style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
          >
            A seamless journey from first conversation to final reveal — crafted for peace of mind.
          </motion.p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-[#35322E]" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 + i * 0.12 }}
                className="relative flex flex-col items-start lg:items-center text-left lg:text-center gap-4"
              >
                <div className="relative z-10 flex items-center justify-center w-16 h-16 border border-[#35322E] bg-[#1E1C1A] dark:bg-[#252320] group-hover:border-[#B8965A]">
                  <span
                    className="text-[#B8965A]"
                    style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400, fontSize: "1.5rem" }}
                  >
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3
                    className="text-xl text-[#F5F0E8] mb-3"
                    style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-xs text-[#6B6560] leading-relaxed"
                    style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                  >
                    {step.description}
                  </p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px border-t border-dashed border-[#B8965A]/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 px-10 py-4 border border-[#B8965A] text-[#B8965A] text-xs tracking-[0.2em] uppercase overflow-hidden hover:text-white transition-all duration-300 hover:shadow-[0_6px_30px_rgba(184,150,90,0.4)] hover:scale-[1.02] active:scale-[0.98]"
            style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
          >
            <span className="relative z-10">Start the Journey</span>
            <span className="absolute inset-0 bg-[#B8965A] -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
