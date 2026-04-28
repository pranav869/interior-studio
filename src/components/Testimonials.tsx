"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Maison Studio transformed our home into something truly beyond imagination. Every detail — from the bespoke joinery to the lighting — was executed with absolute precision. Living here feels like inhabiting a work of art.",
    name: "Priya & Arjun Mehta",
    project: "The Alvar Residence, Mumbai",
    rating: 5,
  },
  {
    quote:
      "Working with Maison was a revelation. They understood our brand identity instantly and translated it into a workspace that energises our entire team. The result was dramatic, functional, and uniquely us.",
    name: "Rajesh Iyer",
    project: "Meridian HQ, Bangalore",
    rating: 5,
  },
  {
    quote:
      "From our first meeting to the final walkthrough, the experience was seamless. They handled everything — we simply walked into our dream home. I cannot imagine trusting anyone else with a project of this importance.",
    name: "Kavitha Nair",
    project: "Kiran Penthouse, Delhi",
    rating: 5,
  },
  {
    quote:
      "The 3D visualisations alone sold us completely. When we saw the finished space it was even better than the renders. Maison's ability to hold a vision and execute it flawlessly is extraordinary.",
    name: "Sameer & Deepa Khanna",
    project: "Villa Seren, Pune",
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="py-28 lg:py-36 bg-[#F2EDE4] dark:bg-[#1F1D1B]">
      <div className="max-w-5xl mx-auto px-6">
        <div ref={ref} className="text-center mb-16">
          <motion.div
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
              Client Voices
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
            What Clients Say
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden min-h-[280px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="flex flex-col items-center text-center gap-8 px-4"
              >
                <div className="flex gap-1">
                  {Array.from({ length: testimonials[index].rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill="#B8965A"
                      strokeWidth={0}
                      className="text-[#B8965A]"
                    />
                  ))}
                </div>

                <blockquote
                  className="text-2xl lg:text-3xl text-[#1E1C1A] dark:text-[#F5F0E8] leading-[1.5] max-w-3xl"
                  style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400, fontStyle: "italic" }}
                >
                  &ldquo;{testimonials[index].quote}&rdquo;
                </blockquote>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-px bg-[#B8965A]" />
                  <p
                    className="text-[#1E1C1A] dark:text-[#F5F0E8] text-sm"
                    style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
                  >
                    {testimonials[index].name}
                  </p>
                  <p
                    className="text-[#A8A39B] text-xs tracking-wide"
                    style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                  >
                    {testimonials[index].project}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-8 mt-12">
            <button
              onClick={prev}
              className="w-11 h-11 border border-[#E5DDD0] dark:border-[#35322E] flex items-center justify-center text-[#6B6560] dark:text-[#A8A39B] hover:border-[#B8965A] hover:text-[#B8965A] transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`transition-all duration-300 ${
                    i === index
                      ? "w-6 h-1 bg-[#B8965A]"
                      : "w-2 h-1 bg-[#E5DDD0] dark:bg-[#35322E]"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 border border-[#E5DDD0] dark:border-[#35322E] flex items-center justify-center text-[#6B6560] dark:text-[#A8A39B] hover:border-[#B8965A] hover:text-[#B8965A] transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
