"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 150, damping: 20 });
  const ringY = useSpring(dotY, { stiffness: 150, damping: 20 });
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const handleEnter = () => setHovered(true);
    const handleLeave = () => setHovered(false);
    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const addListeners = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", handleEnter);
        el.addEventListener("mouseleave", handleLeave);
      });
    };
    addListeners();
    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      observer.disconnect();
    };
  }, [dotX, dotY]);

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ x: dotX, y: dotY }}
        animate={{
          width: hovered ? 6 : 5,
          height: hovered ? 6 : 5,
          opacity: hidden ? 0 : 1,
          backgroundColor: hovered ? "#D4B07A" : "#B8965A",
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Glow ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovered ? 44 : 30,
          height: hovered ? 44 : 30,
          opacity: hidden ? 0 : 1,
          borderColor: hovered ? "rgba(212,176,122,0.8)" : "rgba(184,150,90,0.5)",
          boxShadow: hovered
            ? "0 0 16px rgba(184,150,90,0.35), 0 0 40px rgba(184,150,90,0.12)"
            : "0 0 8px rgba(184,150,90,0.18)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
    </>
  );
}
