"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { number: "12+", label: "Years of Excellence" },
  { number: "340+", label: "Projects Completed" },
  { number: "98%", label: "Client Satisfaction" },
];

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-36 bg-[#FAF8F5] dark:bg-[#1A1917]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <FadeIn className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1616137303024-44b0a20e0c1e?w=900&q=80"
                alt="Elegant interior space"
                fill
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 lg:-right-10 bg-[#B8965A] px-8 py-6 text-white">
              <p
                className="text-3xl"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
              >
                Est. 2012
              </p>
              <p
                className="text-xs tracking-[0.15em] uppercase mt-1 text-white/80"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
              >
                A decade of craft
              </p>
            </div>
          </FadeIn>

          <div className="flex flex-col gap-8">
            <FadeIn delay={0.1}>
              <div className="flex items-center gap-4">
                <div className="w-8 h-px bg-[#B8965A]" />
                <span
                  className="text-xs tracking-[0.25em] uppercase text-[#B8965A]"
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
                >
                  Our Philosophy
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2
                className="text-5xl lg:text-6xl text-[#1E1C1A] dark:text-[#F5F0E8] leading-[1.05]"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
              >
                Where Craft Meets{" "}
                <em style={{ fontStyle: "italic", fontWeight: 300 }}>Vision</em>
              </h2>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p
                className="text-[#6B6560] dark:text-[#A8A39B] leading-[1.9] text-[15px]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
              >
                At Maison Studio, we believe that great design is not merely
                aesthetic — it is an expression of identity. Every space we
                create tells a story uniquely your own. Our team of designers
                approaches each project as a blank canvas, where your lifestyle,
                aspirations, and personality guide every decision.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p
                className="text-[#6B6560] dark:text-[#A8A39B] leading-[1.9] text-[15px]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
              >
                From hand-selected materials to bespoke furniture commissions,
                we craft interiors of extraordinary beauty with uncompromising
                attention to detail — spaces you will love for a lifetime.
              </p>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="grid grid-cols-3 gap-8 pt-6 border-t border-[#E5DDD0] dark:border-[#35322E]">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="text-4xl text-[#B8965A] dark:text-[#C9A96E]"
                      style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
                    >
                      {stat.number}
                    </p>
                    <p
                      className="text-xs text-[#A8A39B] mt-1 leading-snug"
                      style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.6}>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-3 text-sm text-[#1E1C1A] dark:text-[#F5F0E8] hover:text-[#B8965A] dark:hover:text-[#C9A96E] transition-all duration-300 group hover:translate-x-1"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                <span className="text-xs tracking-[0.15em] uppercase">Explore Our Work</span>
                <span className="h-px w-8 bg-current transition-all duration-300 group-hover:w-14" />
              </a>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
