"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WHY_CHOOSE_US } from "@/constants/data";

export default function WhyChooseUs() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % WHY_CHOOSE_US.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + WHY_CHOOSE_US.length) % WHY_CHOOSE_US.length);
  };

  return (
    <section className="py-10 md:py-12 lg:py-14" aria-labelledby="why-choose-heading">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-center md:mb-8"
        >
          <h2 id="why-choose-heading" className="mb-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Why Choose Us
          </h2>
          <p className="mx-auto max-w-2xl text-base text-warm-cream md:text-lg">
            Professional instruction, proven results, inclusive community
          </p>
        </motion.div>

        {/* Slider Container */}
        <div className="relative mx-auto max-w-5xl sm:px-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <div className="overflow-hidden rounded-xl bg-white shadow-2xl">
                <div className="relative h-48 w-full overflow-hidden bg-gray-200 sm:h-60 md:h-72 lg:h-[clamp(260px,36vh,400px)]">
                  <img
                    src={WHY_CHOOSE_US[currentIndex].image}
                    alt={WHY_CHOOSE_US[currentIndex].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="text-white text-6xl">🥋</span>
                  </div>
                </div>
                <div className="p-5 md:p-8">
                  <h3 className="mb-2 flex items-center gap-3 text-2xl font-bold text-primary-black md:text-3xl">
                    <span className="text-2xl text-primary-gold">✓</span>
                    {WHY_CHOOSE_US[currentIndex].title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-mediumGray md:text-lg">
                    {WHY_CHOOSE_US[currentIndex].description}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary-gold text-xl text-primary-black transition-colors hover:bg-white sm:flex"
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary-gold text-xl text-primary-black transition-colors hover:bg-white sm:flex"
            aria-label="Next slide"
          >
            →
          </button>

          {/* Dots Indicator */}
          <div className="mt-4 flex justify-center gap-2">
            {WHY_CHOOSE_US.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-8 bg-primary-gold"
                    : "w-3 bg-neutral-lightGray hover:bg-primary-gold"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <div className="mt-4 flex justify-center gap-4 sm:hidden">
            <button type="button" onClick={prevSlide} aria-label="Previous slide" className="h-11 w-11 rounded-full bg-primary-gold text-xl text-primary-black">←</button>
            <button type="button" onClick={nextSlide} aria-label="Next slide" className="h-11 w-11 rounded-full bg-primary-gold text-xl text-primary-black">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
