"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

type Category = "All" | "Architecture" | "Bedroom" | "Kitchen" | "Living" | "Pooja";

const categories: Category[] = ["All", "Architecture", "Bedroom", "Kitchen", "Living", "Pooja"];

const photos: { src: string; alt: string; category: Exclude<Category, "All">; span?: string }[] = [
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", alt: "Modern villa architecture", category: "Architecture", span: "col-span-2" },
  { src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80", alt: "Luxury master bedroom", category: "Bedroom" },
  { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80", alt: "Modern kitchen design", category: "Kitchen" },
  { src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80", alt: "Contemporary living room", category: "Living" },
  { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", alt: "Elegant bedroom suite", category: "Bedroom" },
  { src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80", alt: "Premium kitchen interior", category: "Kitchen" },
  { src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80", alt: "Luxury living space", category: "Living", span: "col-span-2" },
  { src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80", alt: "Contemporary architecture", category: "Architecture" },
  { src: "https://images.unsplash.com/photo-1603825492444-4a1fc3f89b04?w=800&q=80", alt: "Serene pooja room", category: "Pooja" },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All" ? photos : photos.filter((p) => p.category === active);

  return (
    <section id="gallery" className="py-28 lg:py-36 bg-[#FAF8F5] dark:bg-[#1A1917]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#B8965A]" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#B8965A]"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}>
              Portfolio
            </span>
            <div className="w-8 h-px bg-[#B8965A]" />
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#1E1C1A] dark:text-[#F5F0E8] mb-4"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}>
            Our Work in Frames
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                active === cat
                  ? "bg-[#B8965A] text-white shadow-[0_4px_16px_rgba(184,150,90,0.35)]"
                  : "border border-[#E5DDD0] dark:border-[#35322E] text-[#6B6560] dark:text-[#A8A39B] hover:border-[#B8965A] hover:text-[#B8965A]"
              }`}
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((photo, i) => (
              <motion.div
                key={photo.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={`relative overflow-hidden group aspect-square ${photo.span ?? ""}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-400 flex items-end p-4">
                  <span
                    className="text-white/0 group-hover:text-white/90 text-xs tracking-[0.15em] uppercase transition-all duration-300 translate-y-3 group-hover:translate-y-0"
                    style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                  >
                    {photo.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
