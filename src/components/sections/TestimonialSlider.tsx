"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge, Container } from "@/components/ui";
import { TESTIMONIALS } from "@/constants/data";

const ROTATE_MS = 6000;

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % TESTIMONIALS.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Student testimonials"
      className="bg-primary-black py-16 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Container className="text-center">
        <h2 className="mb-10 text-white">Student Stories</h2>
        <div className="mx-auto min-h-[180px] max-w-2xl" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4 }}
            >
              <blockquote className="mb-6 text-lg text-neutral-lightGray">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center justify-center gap-3">
                <span className="font-semibold">{current.name}</span>
                <Badge belt={current.belt} />
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((_, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              aria-label={`Show testimonial ${dotIndex + 1}`}
              aria-current={dotIndex === index}
              onClick={() => setIndex(dotIndex)}
              className="flex min-h-12 min-w-12 items-center justify-center"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  dotIndex === index ? "bg-primary-gold" : "bg-neutral-mediumGray"
                }`}
              />
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
