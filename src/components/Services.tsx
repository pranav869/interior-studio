"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingBag, Factory, Home, Building2 } from "lucide-react";

const services = [
  {
    icon: ShoppingBag,
    title: "Retail Interiors",
    description:
      "Transform your retail space into an immersive brand experience. We design showrooms, boutiques and stores that attract, engage and convert customers.",
    accent: "01",
  },
  {
    icon: Factory,
    title: "Industrial Interiors",
    description:
      "Functional yet refined industrial spaces — warehouses, factories and workplaces designed for efficiency, safety and a strong brand presence.",
    accent: "02",
  },
  {
    icon: Home,
    title: "Premium Residential Interiors",
    description:
      "Luxury homes designed around your lifestyle. From 1 BHK apartments to sprawling villas, every space crafted with precision and warmth.",
    accent: "03",
  },
  {
    icon: Building2,
    title: "Commercial Interiors",
    description:
      "Corporate offices, co-working hubs, hospitals and hospitality spaces — we create commercial environments that are productive, on-brand and memorable.",
    accent: "04",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: index * 0.13 }}
      className="group relative flex flex-col gap-6 p-8 lg:p-10 border border-[#E5DDD0] dark:border-[#35322E] hover:border-[#B8965A] dark:hover:border-[#C9A96E] transition-all duration-500 hover:-translate-y-2 bg-white dark:bg-[#1F1D1B] hover:shadow-[0_24px_60px_-10px_rgba(184,150,90,0.18),0_0_0_1px_rgba(184,150,90,0.1)]"
    >
      <span
        className="text-xs text-[#E5DDD0] dark:text-[#35322E] group-hover:text-[#B8965A]/30 dark:group-hover:text-[#C9A96E]/30 transition-colors duration-500 absolute top-8 right-8"
        style={{ fontFamily: "var(--font-cormorant)", fontSize: "4rem", fontWeight: 300, lineHeight: 1 }}
      >
        {service.accent}
      </span>

      <div className="w-10 h-10 flex items-center justify-center text-[#B8965A] dark:text-[#C9A96E] group-hover:scale-110 transition-transform duration-300">
        <service.icon size={26} strokeWidth={1.2} />
      </div>

      <div>
        <h3
          className="text-2xl text-[#1E1C1A] dark:text-[#F5F0E8] mb-3"
          style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
        >
          {service.title}
        </h3>
        <p
          className="text-[#6B6560] dark:text-[#A8A39B] leading-relaxed text-sm"
          style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
        >
          {service.description}
        </p>
      </div>

      <div className="flex items-center gap-3 mt-auto pt-4">
        <span
          className="text-xs tracking-[0.15em] uppercase text-[#B8965A] dark:text-[#C9A96E] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
        >
          Learn More
        </span>
        <span className="h-px w-0 group-hover:w-8 bg-[#B8965A] dark:bg-[#C9A96E] transition-all duration-500" />
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-28 lg:py-36 bg-[#F2EDE4] dark:bg-[#1F1D1B]">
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
              End to End Interior Solution
            </span>
            <div className="w-8 h-px bg-[#B8965A]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-6xl text-[#1E1C1A] dark:text-[#F5F0E8]"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
          >
              End To End Interior Solution
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-[#6B6560] dark:text-[#A8A39B] max-w-xl mx-auto text-sm leading-relaxed"
            style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
          >
            From first consultation to final handover — residential, commercial, retail and industrial spaces designed to perfection across Tamil Nadu.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
