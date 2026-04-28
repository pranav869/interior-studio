"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Maison Studio! I'd like to discuss an interior design project."
  );
  const href = `https://wa.me/919876543210?text=${message}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-shadow group overflow-hidden"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
    >
      <MessageCircle size={18} strokeWidth={1.8} />
      <span
        className="text-xs tracking-wide"
        style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
      >
        WhatsApp Us
      </span>
    </motion.a>
  );
}
