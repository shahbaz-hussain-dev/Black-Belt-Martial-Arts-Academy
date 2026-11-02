"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import FreeTrialButton from "@/components/forms/FreeTrialButton";

export default function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={parallaxRef}
      className="relative w-full h-screen md:min-h-screen overflow-hidden bg-primary-black"
    >
      {/* Background Video - Martial Arts Training from Free Stock */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover hidden md:block"
      >
        {/* Free martial arts training video from Pixabay */}
        <source src="https://cdn.pixabay.com/vimeo/759922485/Karate-91791.mp4" type="video/mp4" />
        {/* Fallback video */}
        <source src="https://www.pexels.com/download/video/3571093/" type="video/mp4" />
      </video>

      {/* Fallback background - gradient for visual interest */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-neutral-darkGray via-primary-black to-primary-black"
        initial={{ scale: 1 }}
        whileInView={{ scale: 1.02 }}
        transition={{ duration: 10 }}
      />

      {/* Dark Overlay (30% opacity) */}
      <div className="absolute inset-0 bg-black opacity-30" />

      {/* Text Content - Left Aligned */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 max-w-2xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4">
          Transform Through Discipline
        </h1>

        <p className="text-xl md:text-2xl text-primary-gold font-semibold mb-8 leading-relaxed">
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
      >
        <p className="text-sm">Scroll to explore</p>
        <svg className="w-6 h-6 mx-auto mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
