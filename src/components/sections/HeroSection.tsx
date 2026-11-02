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
      {/* Animated Background with Video Support */}
      {/* Video - if you add video.mp4, it will play here */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover hidden md:block"
        onError={() => console.log("Video not found - using gradient fallback")}
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Animated gradient background with martial arts energy effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-neutral-darkGray via-primary-black to-neutral-darkGray"
        initial={{ scale: 1 }}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.9, 1, 0.9]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated martial arts energy lines - creates video-like effect */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
      >
        {/* Horizontal energy lines */}
        <motion.line
          x1="0"
          y1="200"
          x2="1200"
          y2="200"
          stroke="#D4AF37"
          strokeWidth="1"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.line
          x1="0"
          y1="400"
          x2="1200"
          y2="400"
          stroke="#D97706"
          strokeWidth="1"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 0] }}
          transition={{ duration: 2.5, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.line
          x1="0"
          y1="600"
          x2="1200"
          y2="600"
          stroke="#D4AF37"
          strokeWidth="1"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 0] }}
          transition={{ duration: 3, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Diagonal power lines */}
        <motion.line
          x1="0"
          y1="0"
          x2="1200"
          y2="800"
          stroke="#D4AF37"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.line
          x1="1200"
          y1="0"
          x2="0"
          y2="800"
          stroke="#D97706"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 4, delay: 1, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Center power burst circles */}
        <motion.circle
          cx="600"
          cy="400"
          r="50"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2"
          initial={{ r: 20, opacity: 1 }}
          animate={{ r: [20, 150, 300], opacity: [1, 0.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.circle
          cx="600"
          cy="400"
          r="50"
          fill="none"
          stroke="#D97706"
          strokeWidth="2"
          initial={{ r: 20, opacity: 1 }}
          animate={{ r: [20, 150, 300], opacity: [1, 0.5, 0] }}
          transition={{ duration: 3, delay: 1.5, repeat: Infinity, ease: "easeOut" }}
        />
      </svg>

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
