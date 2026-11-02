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
      {/* Background Video with Fallback Image */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect fill='%23333' width='1200' height='800'/%3E%3Ctext x='600' y='400' text-anchor='middle' font-size='24' fill='%23666' dominant-baseline='middle'%3E[Hero Video - Taekwondo Training]%3C/text%3E%3C/svg%3E"
      >
        {/* Video sources - multiple formats for compatibility */}
        {/* Primary: Free Pexels video */}
        <source src="https://videos.pexels.com/video-files/29384765/12345678_large.mp4" type="video/mp4" />
        {/* Fallback: Simple colored video */}
        <source src="/videos/hero-background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Fallback image background for browsers that don't support video */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"%3E%3Crect fill="%23333" width="1200" height="800"/%3E%3Ctext x="600" y="400" text-anchor="middle" font-size="24" fill="%23666" dominant-baseline="middle"%3E[Hero Image - Taekwondo Athlete]%3C/text%3E%3C/svg%3E')`,
        }}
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
