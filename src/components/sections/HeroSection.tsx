"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    heading: ["Stronger Body.", "Sharper Mind.", "Balanced Life."],
    description: "Martial Arts • Fitness • Self-Defense • Yoga • Wellness",
    button: "Explore Our Programs",
    href: "/programs",
    image: "/images/martial-arts-hero.jpg",
  },
  {
    heading: ["Discover Your", "Inner Strength"],
    description: "Train with Purpose • Build Confidence • Embrace Wellness",
    button: "Start Your Journey",
    href: "/enroll",
    image: "/images/hero-training.jpg",
  },
  {
    heading: ["Train Your Body.", "Empower Your Mind.", "Transform Your Life."],
    description: "Muay Thai • Karate • Bando • Kickboxing • Yoga • Fitness",
    button: "Join Us Today",
    href: "/enroll",
    image: "/images/hero-martial-arts.jpg",
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    const updateTimer = () => {
      if (timer) clearInterval(timer);
      if (!paused && !interacting && !reducedMotion.matches) {
        timer = setInterval(() => setActive((index) => (index + 1) % slides.length), 6000);
      }
    };
    updateTimer();
    reducedMotion.addEventListener("change", updateTimer);
    return () => {
      if (timer) clearInterval(timer);
      reducedMotion.removeEventListener("change", updateTimer);
    };
  }, [paused, interacting, active]);

  const slide = slides[active];

  return (
    <section
      aria-label="Academy highlights"
      aria-roledescription="carousel"
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
      }}
      className="relative w-full h-screen min-h-[560px] md:min-h-screen overflow-hidden bg-primary-black"
    >
      {slides.map((item, index) => (
        <img
          key={item.image}
          src={item.image}
          alt=""
          aria-hidden="true"
          fetchPriority={index === 0 ? "high" : "auto"}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 motion-reduce:transition-none ${index === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />

      {/* Text Content - Left Aligned */}
      <motion.div
        key={active}
        className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 max-w-3xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4" style={{ textShadow: "0 4px 12px rgba(0, 0, 0, 0.6)" }}>
          {slide.heading.map((line) => <span key={line} className="block">{line}</span>)}
        </h1>

        <p className="text-xl md:text-2xl text-primary-gold font-semibold mb-8 leading-relaxed" style={{ textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)" }}>
          {slide.description}
        </p>

        <div className="w-fit">
          <Link href={slide.href} className="inline-flex h-12 items-center justify-center bg-primary-gold px-6 font-semibold text-primary-black transition-colors hover:bg-primary-red hover:text-white">
            {slide.button}
          </Link>
        </div>
      </motion.div>

      <div className="absolute bottom-6 right-6 z-10 flex items-center gap-3 md:right-12" aria-label="Slide controls">
        {slides.map((item, index) => (
          <button
            key={item.image}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
            className={`h-3 w-3 rounded-full border border-white ${index === active ? "bg-primary-gold" : "bg-white/30"}`}
          />
        ))}
        <button type="button" onClick={() => setPaused(!paused)} className="text-sm text-white underline">
          {paused ? "Play" : "Pause"}
        </button>
      </div>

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
