"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";

const projectTypes = [
  "Residential Interior",
  "Commercial Space",
  "Renovation & Turnkey",
  "3D Visualisation",
  "Other",
];

const budgets = [
  "₹10L – ₹25L",
  "₹25L – ₹50L",
  "₹50L – ₹1Cr",
  "₹1Cr+",
  "Not decided yet",
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-transparent border-b border-[#E5DDD0] dark:border-[#35322E] py-3 text-sm text-[#1E1C1A] dark:text-[#F5F0E8] placeholder-[#A8A39B] focus:outline-none focus:border-[#B8965A] dark:focus:border-[#C9A96E] transition-colors duration-300";

  return (
    <section id="contact" className="py-28 lg:py-36 bg-[#F2EDE4] dark:bg-[#1F1D1B]">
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
              Get in Touch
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
            Begin Your Transformation
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16 gap-6">
                <div className="w-16 h-16 border border-[#B8965A] flex items-center justify-center">
                  <Send size={24} className="text-[#B8965A]" />
                </div>
                <h3
                  className="text-3xl text-[#1E1C1A] dark:text-[#F5F0E8]"
                  style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
                >
                  Thank You
                </h3>
                <p
                  className="text-[#6B6560] dark:text-[#A8A39B] text-sm leading-relaxed max-w-sm"
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                >
                  We've received your enquiry and will be in touch within 24 hours to schedule your complimentary consultation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                    />
                  </div>
                </div>

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                />

                <select
                  name="projectType"
                  value={form.projectType}
                  onChange={handleChange}
                  required
                  className={`${inputClass} cursor-pointer`}
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                >
                  <option value="" disabled>
                    Project Type
                  </option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className={`${inputClass} cursor-pointer`}
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                >
                  <option value="" disabled>
                    Approximate Budget
                  </option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>

                <textarea
                  name="message"
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  className={`${inputClass} resize-none`}
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}
                />

                <button
                  type="submit"
                  className="group relative self-start flex items-center gap-3 px-10 py-4 bg-[#B8965A] text-white text-xs tracking-[0.2em] uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_6px_30px_rgba(184,150,90,0.45)] hover:scale-[1.02] active:scale-[0.98]"
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Send Enquiry
                    <Send size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-[#D4B07A] to-[#9E7A3E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col gap-10"
          >
            <div className="flex flex-col gap-5">
              {[
                {
                  icon: MapPin,
                  label: "Rajapalayam (HQ)",
                  value: "43a, Railway Feeder Rd, Near Union Bank,\nKamaraj Nagar, Rajapalayam — 626 117",
                  href: "tel:+919363419550",
                  phone: "+91 93634 19550",
                },
                {
                  icon: MapPin,
                  label: "Chennai",
                  value: "No.10/2 (Plot No.19) 2nd Floor, Inner Ring Road,\nJawaharlal Nehru Salai, Koyambedu — 600 107",
                  href: "tel:+916379234257",
                  phone: "+91 63792 34257",
                },
                {
                  icon: MapPin,
                  label: "Coimbatore",
                  value: "1st Floor, 1140, Trichy Rd, near Chinthamani,\nRukmani Nagar, Ramanathapuram — 641 045",
                  href: "tel:+918754236025",
                  phone: "+91 87542 36025",
                },
                {
                  icon: MapPin,
                  label: "Tenkasi",
                  value: "Near VVG Indian Oil Petrol Bunk,\nKuthukalvalasai, Tenkasi — 627 803",
                  href: "tel:+919363419550",
                  phone: "+91 93634 19550",
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div className="shrink-0 w-9 h-9 border border-[#E5DDD0] dark:border-[#35322E] flex items-center justify-center text-[#B8965A] dark:text-[#C9A96E] mt-0.5">
                    <item.icon size={14} strokeWidth={1.3} />
                  </div>
                  <div>
                    <p
                      className="text-[10px] tracking-[0.2em] uppercase text-[#B8965A] mb-1"
                      style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 500 }}
                    >
                      {item.label}
                    </p>
                    <p className="text-xs text-[#6B6560] dark:text-[#A8A39B] whitespace-pre-line leading-relaxed"
                      style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}>
                      {item.value}
                    </p>
                    <a href={item.href}
                      className="text-xs text-[#B8965A] hover:text-[#D4B07A] transition-colors mt-1 inline-block"
                      style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}>
                      {item.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full h-56 overflow-hidden border border-[#E5DDD0] dark:border-[#35322E]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.3!2d77.558!3d9.4515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cf5f00000001%3A0x1!2sRajapalayam%2C+Tamil+Nadu!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0.4) contrast(1.05)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="D2B Interiors Rajapalayam HQ"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
