"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, CheckCircle } from "lucide-react";
import Image from "next/image";

const locations = ["Chennai","Coimbatore","Rajapalayam","Tenkasi","Madurai","Trichy","Salem","Tirunelveli","Nagercoil","Other"];
const projectNeeds = ["Residential Interior","Commercial Interior","Retail Interior","Industrial Interior","Full Turnkey","Renovation"];
const bhkOptions = ["1 BHK","2 BHK","3 BHK","4 BHK","5 BHK+","Villa / Duplex","Commercial Space"];

const inputCls = "w-full bg-white/80 dark:bg-[#2A2725]/80 border border-[#E5DDD0] dark:border-[#35322E] text-[#1E1C1A] dark:text-[#F5F0E8] placeholder-[#A8A39B] text-xs px-4 py-3 focus:outline-none focus:border-[#B8965A] transition-colors duration-200";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const [form, setForm] = useState({ name: "", phone: "", email: "", location: "", need: "", bhk: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section ref={ref} className="relative w-full min-h-screen overflow-hidden">
      {/* Ken Burns background */}
      <motion.div className="absolute inset-0" style={{ y }}
        initial={{ scale: 1.1 }} animate={{ scale: 1 }}
        transition={{ duration: 9, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Image src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=85"
          alt="D2B Interiors luxury space" fill priority className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/55 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }}
        className="relative z-10 min-h-screen flex items-center pt-[108px] pb-16 px-6"
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left: Headline */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div className="flex items-center justify-center lg:justify-start gap-3 mb-6"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <motion.div className="h-px bg-[#D4B07A]" initial={{ width: 0 }} animate={{ width: 28 }} transition={{ duration: 0.8, delay: 0.4 }} />
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#D4B07A]"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}>
                Tamil Nadu's #1 Interior Design Studio
              </span>
            </motion.div>

            <motion.h1
              className="text-[clamp(2.2rem,5.5vw,4.2rem)] text-white leading-[1.1] mb-6"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
              initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              Tamil Nadu's Trusted Interior Designers for Homes, Offices &{" "}
              <em style={{ fontStyle: "italic", fontWeight: 300, color: "#D4B07A" }}>Commercial Spaces</em>
            </motion.h1>

            <motion.div className="flex items-center justify-center lg:justify-start gap-4 mb-8"
              initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }} style={{ transformOrigin: "left" }}
            >
              <div className="w-10 h-px bg-[#B8965A]/70" />
              <div className="w-[5px] h-[5px] rotate-45 border border-[#B8965A]" />
              <div className="w-10 h-px bg-[#B8965A]/70" />
            </motion.div>

            <motion.p className="text-sm md:text-[15px] text-white/55 max-w-md mb-10 leading-[1.95] mx-auto lg:mx-0"
              style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95 }}
            >
              Luxury Interiors at unbelievable Prices with Exceptional Quality.
            </motion.p>

            {/* Trust badges */}
            <motion.div className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
            >
              {["10 Yr Warranty", "500+ Projects", "45-Day Move-in", "146 Quality Checks"].map((b) => (
                <span key={b} className="flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-white/60"
                  style={{ fontFamily: "var(--font-dm-sans)" }}>
                  <CheckCircle size={11} className="text-[#B8965A]" />
                  {b}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Form Card */}
          <motion.div className="w-full lg:w-[420px] shrink-0"
            initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-white/96 dark:bg-[#1E1C1A]/96 backdrop-blur-xl shadow-[0_32px_80px_rgba(0,0,0,0.4)] p-8">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#B8965A] mb-2"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}>
                Free Consultation
              </p>
              <h3 className="text-xl text-[#1E1C1A] dark:text-[#F5F0E8] mb-6 leading-snug"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}>
                Get Your Free Estimate
              </h3>

              {submitted ? (
                <div className="flex flex-col items-center gap-4 py-8 text-center">
                  <CheckCircle size={40} className="text-[#B8965A]" />
                  <p className="text-sm text-[#1E1C1A] dark:text-[#F5F0E8]"
                    style={{ fontFamily: "var(--font-dm-sans)" }}>
                    Thank you! Our team will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input required placeholder="Your Name" value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    className={inputCls} style={{ fontFamily: "var(--font-dm-sans)" }} />
                  <input required placeholder="Phone Number" value={form.phone} type="tel"
                    onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                    className={inputCls} style={{ fontFamily: "var(--font-dm-sans)" }} />
                  <input required placeholder="Email Address" value={form.email} type="email"
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    className={inputCls} style={{ fontFamily: "var(--font-dm-sans)" }} />
                  <select required value={form.location}
                    onChange={e => setForm(p => ({ ...p, location: e.target.value }))}
                    className={`${inputCls} ${!form.location ? "text-[#A8A39B]" : ""}`}
                    style={{ fontFamily: "var(--font-dm-sans)" }}>
                    <option value="">Property Location</option>
                    {locations.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                  <select required value={form.need}
                    onChange={e => setForm(p => ({ ...p, need: e.target.value }))}
                    className={`${inputCls} ${!form.need ? "text-[#A8A39B]" : ""}`}
                    style={{ fontFamily: "var(--font-dm-sans)" }}>
                    <option value="">Project Need</option>
                    {projectNeeds.map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                  <select required value={form.bhk}
                    onChange={e => setForm(p => ({ ...p, bhk: e.target.value }))}
                    className={`${inputCls} ${!form.bhk ? "text-[#A8A39B]" : ""}`}
                    style={{ fontFamily: "var(--font-dm-sans)" }}>
                    <option value="">No of BHK</option>
                    {bhkOptions.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <button type="submit"
                    className="group relative mt-2 w-full py-4 bg-[#B8965A] text-white text-xs tracking-[0.22em] uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(184,150,90,0.5)] hover:scale-[1.02] active:scale-[0.98]"
                    style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 500 }}>
                    <span className="relative z-10">Get Free Estimate →</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-[#D4B07A] to-[#9E7A3E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.a href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/35 hover:text-white/65 transition-colors"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span className="text-[9px] tracking-[0.3em] uppercase" style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}>Scroll</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown size={14} />
        </motion.div>
      </motion.a>
    </section>
  );
}
