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
    <section className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-warm-cream max-w-2xl mx-auto">
            Professional instruction, proven results, inclusive community
          </p>
        </motion.div>

        {/* Slider Container */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-2xl">
                <div className="w-full h-80 bg-gray-200 overflow-hidden relative">
                  <img
                    src={WHY_CHOOSE_US[currentIndex].image}
                    alt={WHY_CHOOSE_US[currentIndex].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="text-white text-6xl">🥋</span>
                  </div>
                </div>
                <div className="p-12">
                  <h3 className="text-3xl font-bold text-primary-black mb-4 flex items-center gap-3">
                    <span className="text-primary-gold text-4xl">✓</span>
                    {WHY_CHOOSE_US[currentIndex].title}
                  </h3>
                  <p className="text-neutral-mediumGray text-lg leading-relaxed">
                    {WHY_CHOOSE_US[currentIndex].description}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-16 bg-primary-gold text-primary-black p-3 rounded-full hover:bg-white transition-colors duration-300"
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-16 bg-primary-gold text-primary-black p-3 rounded-full hover:bg-white transition-colors duration-300"
            aria-label="Next slide"
          >
            →
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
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
        </div>
      </div>
    </section>
  );
}
