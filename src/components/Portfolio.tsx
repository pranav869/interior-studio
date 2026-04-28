"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "The Alvar Residence",
    type: "Residential · Mumbai",
    year: "2024",
    img: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=80",
    size: "tall",
    description:
      "A 4,200 sq ft family home designed around natural materials and abundant light. Handcrafted joinery, bespoke stone surfaces, and a curated palette of warm neutrals define this peaceful sanctuary.",
    scope: ["Interior Design", "Furniture Curation", "Lighting Design"],
  },
  {
    id: 2,
    title: "Noa Boutique Hotel",
    type: "Hospitality · Goa",
    year: "2023",
    img: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=900&q=80",
    size: "normal",
    description:
      "A 22-room boutique hotel celebrating the Goan vernacular through contemporary design. Locally sourced materials, artisan crafts, and layered textiles create an immersive sense of place.",
    scope: ["Concept Design", "FF&E", "Art Direction"],
  },
  {
    id: 3,
    title: "Kiran Penthouse",
    type: "Residential · Delhi",
    year: "2024",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80",
    size: "normal",
    description:
      "A sky-high penthouse where minimalism meets warmth. The open-plan kitchen and living area flow seamlessly onto a panoramic terrace, crafted for the discerning urban connoisseur.",
    scope: ["Full Turnkey", "3D Visualisation", "Project Management"],
  },
  {
    id: 4,
    title: "Meridian HQ",
    type: "Commercial · Bangalore",
    year: "2023",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80",
    size: "tall",
    description:
      "A 15,000 sq ft tech headquarters designed to inspire creativity and collaboration. Biophilic elements, dynamic zoning, and brand-led design create a workspace unlike any other.",
    scope: ["Commercial Design", "Branding Integration", "Workplace Strategy"],
  },
  {
    id: 5,
    title: "Villa Seren",
    type: "Residential · Pune",
    year: "2022",
    img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900&q=80",
    size: "normal",
    description:
      "A serene villa where indoor and outdoor living merge. Expansive dining areas, material richness, and a restrained palette create a home that breathes and evolves with the seasons.",
    scope: ["Interior Architecture", "Landscape Coordination", "Custom Furniture"],
  },
  {
    id: 6,
    title: "The Silk Spa",
    type: "Wellness · Chennai",
    year: "2023",
    img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80",
    size: "normal",
    description:
      "A luxury wellness sanctuary designed to restore and rejuvenate. Stone, water, and botanical elements are interwoven with sensory lighting to create an experience of pure tranquility.",
    scope: ["Wellness Design", "Lighting Concept", "Material Sourcing"],
  },
];

export default function Portfolio() {
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="portfolio" className="py-28 lg:py-36 bg-[#FAF8F5] dark:bg-[#1A1917]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-[#B8965A]" />
              <span
                className="text-xs tracking-[0.25em] uppercase text-[#B8965A]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
              >
                Featured Work
              </span>
            </div>
            <h2
              className="text-5xl lg:text-6xl text-[#1E1C1A] dark:text-[#F5F0E8]"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
            >
              Selected Projects
            </h2>
          </motion.div>
          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-3 text-xs tracking-[0.15em] uppercase text-[#6B6560] dark:text-[#A8A39B] hover:text-[#B8965A] dark:hover:text-[#C9A96E] transition-colors group"
            style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
          >
            Start Your Project
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.1 }}
              className={`group relative overflow-hidden cursor-pointer ${
                project.size === "tall" ? "md:row-span-2" : ""
              }`}
              style={{ aspectRatio: project.size === "tall" ? "3/4" : "4/3" }}
              onClick={() => setSelected(project)}
            >
              <Image
                src={project.img}
                alt={project.title}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-108"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <p
                  className="text-xs tracking-[0.15em] uppercase text-[#D4B07A] mb-1"
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                >
                  {project.type}
                </p>
                <h3
                  className="text-xl text-white"
                  style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
                >
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 mt-3">
                  <span
                    className="text-xs tracking-[0.1em] uppercase text-white/70"
                    style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                  >
                    View Project
                  </span>
                  <span className="h-px w-4 bg-[#D4B07A]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />
            <motion.div
              className="relative w-full max-w-5xl bg-[#FAF8F5] dark:bg-[#1F1D1B] overflow-hidden grid md:grid-cols-2"
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[500px]">
                <Image
                  src={selected.img}
                  alt={selected.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-between p-8 lg:p-12">
                <div>
                  <p
                    className="text-xs tracking-[0.2em] uppercase text-[#B8965A] dark:text-[#C9A96E] mb-2"
                    style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
                  >
                    {selected.type} · {selected.year}
                  </p>
                  <h3
                    className="text-4xl text-[#1E1C1A] dark:text-[#F5F0E8] mb-6"
                    style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
                  >
                    {selected.title}
                  </h3>
                  <p
                    className="text-[#6B6560] dark:text-[#A8A39B] leading-relaxed text-sm mb-8"
                    style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                  >
                    {selected.description}
                  </p>
                  <div>
                    <p
                      className="text-xs tracking-[0.2em] uppercase text-[#A8A39B] mb-3"
                      style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
                    >
                      Scope of Work
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selected.scope.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1.5 border border-[#E5DDD0] dark:border-[#35322E] text-xs text-[#6B6560] dark:text-[#A8A39B]"
                          style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="mt-8 inline-flex items-center gap-3 px-6 py-3 bg-[#B8965A] text-white text-xs tracking-[0.15em] uppercase hover:bg-[#D4B07A] transition-colors self-start"
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
                >
                  Start a Similar Project
                </a>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors rounded-full"
              >
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
