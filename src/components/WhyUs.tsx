"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, MapPin, Factory, Clock, CheckSquare, Wrench, Cpu } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Upto 10 Years Warranty",
    description:
      "We stand behind every project with an industry-leading warranty of up to 10 years on workmanship and materials.",
  },
  {
    icon: MapPin,
    title: "Leading Designers in Tamil Nadu",
    description:
      "Trusted by 500+ clients across Chennai, Coimbatore, Rajapalayam, Tenkasi and growing — Tamil Nadu's most reliable interior brand.",
  },
  {
    icon: Factory,
    title: "In-House Manufacturing Unit",
    description:
      "Our own manufacturing facility ensures unmatched quality control, faster turnaround and significant cost savings passed to you.",
  },
  {
    icon: Clock,
    title: "45 Days Move-in Guarantee",
    description:
      "We deliver your fully completed interior within 45 days — guaranteed. No delays, no excuses.",
  },
  {
    icon: CheckSquare,
    title: "146+ Quality Checks",
    description:
      "Every project passes through 146 rigorous quality checkpoints before handover, ensuring perfection in every corner.",
  },
  {
    icon: Wrench,
    title: "Post-Installation Support",
    description:
      "Our relationship doesn't end at handover. We provide dedicated maintenance and support services long after move-in.",
  },
  {
    icon: Cpu,
    title: "Tech + AI Driven Solutions",
    description:
      "We leverage cutting-edge 3D visualisation and AI-assisted design tools so you see your space before a single nail is hammered.",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-28 lg:py-36 bg-[#FAF8F5] dark:bg-[#1A1917]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-8 h-px bg-[#B8965A]" />
              <span
                className="text-xs tracking-[0.25em] uppercase text-[#B8965A]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                Why Choose Us
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl lg:text-6xl text-[#1E1C1A] dark:text-[#F5F0E8] mb-8"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
            >
              The Maison Difference
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[#6B6560] dark:text-[#A8A39B] leading-[1.9] text-[15px] max-w-md"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
            >
              We don't just design spaces — we create environments that shape how you feel, work, and live. Our commitment to excellence is absolute and unwavering.
            </motion.p>

            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="inline-flex items-center gap-3 mt-10 px-8 py-3.5 bg-[#1E1C1A] dark:bg-[#F5F0E8] text-[#FAF8F5] dark:text-[#1E1C1A] text-xs tracking-[0.15em] uppercase hover:opacity-80 transition-opacity"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
            >
              Book a Consultation
            </motion.a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 + i * 0.08 }}
                className="flex gap-4 p-6 border border-[#E5DDD0] dark:border-[#35322E] hover:border-[#B8965A] dark:hover:border-[#C9A96E] transition-colors duration-400 group"
              >
                <div className="shrink-0 text-[#B8965A] dark:text-[#C9A96E] mt-0.5 group-hover:scale-110 transition-transform duration-300">
                  <reason.icon size={20} strokeWidth={1.3} />
                </div>
                <div>
                  <h3
                    className="text-base text-[#1E1C1A] dark:text-[#F5F0E8] mb-2"
                    style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                  >
                    {reason.title}
                  </h3>
                  <p
                    className="text-xs text-[#6B6560] dark:text-[#A8A39B] leading-relaxed"
                    style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                  >
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
