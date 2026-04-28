"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
  {
    id: "dQw4w9WgXcQ",
    title: "3 BHK Premium Residential — Chennai",
    location: "Chennai",
  },
  {
    id: "jNQXAC9IVRw",
    title: "Modern Office Interior — Coimbatore",
    location: "Coimbatore",
  },
  {
    id: "L_jWHffIx5E",
    title: "Luxury Villa — Rajapalayam",
    location: "Rajapalayam",
  },
];

export default function ProjectVideos() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 bg-[#FAF8F5] dark:bg-[#1A1917]">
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
            <span
              className="text-[10px] tracking-[0.3em] uppercase text-[#B8965A]"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
            >
              Watch Our Work
            </span>
            <div className="w-8 h-px bg-[#B8965A]" />
          </div>
          <h2
            className="text-4xl lg:text-5xl text-[#1E1C1A] dark:text-[#F5F0E8]"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
          >
            Our Project Videos
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {videos.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4"
            >
              <div className="relative w-full aspect-video bg-[#1E1C1A] dark:bg-[#252320] overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${v.id}`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div>
                <p
                  className="text-sm text-[#1E1C1A] dark:text-[#F5F0E8] leading-snug"
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
                >
                  {v.title}
                </p>
                <p
                  className="text-[10px] tracking-[0.15em] uppercase text-[#B8965A] mt-1"
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                >
                  {v.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
