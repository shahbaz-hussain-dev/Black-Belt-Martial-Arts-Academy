"use client";

import { motion } from "framer-motion";
import FreeTrialButton from "@/components/forms/FreeTrialButton";

export default function HeroSection() {
  return (
    <section
      className="relative w-full h-screen md:min-h-screen overflow-hidden bg-primary-black"
    >
      <img
        src="/images/martial-arts-hero.jpg"
        alt="Martial artist practicing a focused stance"
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />

      {/* Text Content - Left Aligned */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 max-w-2xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4" style={{ textShadow: "0 4px 12px rgba(0, 0, 0, 0.6)" }}>
          Transform Through Discipline
        </h1>

        <p className="text-xl md:text-2xl text-primary-gold font-semibold mb-8 leading-relaxed" style={{ textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)" }}>
          Taekwondo training for all ages • Character • Fitness • Confidence
        </p>

        <div className="w-fit">
          <FreeTrialButton />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-center"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ textShadow: "0 2px 8px rgba(0, 0, 0, 0.7)" }}
      >
        <p className="text-sm">Scroll to explore</p>
        <svg className="w-6 h-6 mx-auto mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
