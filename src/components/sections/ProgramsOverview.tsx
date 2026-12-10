"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const DISTINCTIONS = [
  {
    title: "Kids Classes",
    description: "Build coordination, confidence, and focus in a safe class for ages 5–12.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Teen Development",
    description: "Develop strength, resilience, and healthy habits with a supportive team.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Adult Training",
    description: "Beginner-friendly training for fitness, practical skills, and stress relief.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Black Belt Pathway",
    description: "Follow a clear progression with achievable goals at every belt level.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Self-Defense Skills",
    description: "Practice awareness, control, and practical techniques with qualified guidance.",
    image: "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Fitness & Strength",
    description: "Improve stamina, flexibility, balance, and full-body strength as you train.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Discipline & Focus",
    description: "Practice respect, patience, and concentration inside and outside class.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Competition Prep",
    description: "Prepare for tournaments with structured practice and supportive coaching.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=450&fit=crop&q=80",
  },
];

export default function ProgramsOverview() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  return (
    <section className="bg-warm-cream py-20">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-primary-black md:text-5xl">Our Distinction</h2>
          <p className="mx-auto max-w-2xl text-neutral-mediumGray">
            Discover the skills and support that make every step of your training count.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {DISTINCTIONS.map(({ title, description, image }, index) => {
            const flipped = flippedCard === index;

            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
                className="min-w-0"
              >
                <button
                  type="button"
                  aria-label={`${title}: ${flipped ? "hide" : "show"} details`}
                  aria-pressed={flipped}
                  onClick={() => setFlippedCard(flipped ? null : index)}
                  className={`distinction-card block w-full text-left ${flipped ? "is-flipped" : ""}`}
                >
                  <span className="distinction-card-inner">
                    <span className="distinction-card-face distinction-card-front">
                      <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                      <span className="absolute inset-x-0 bottom-0 p-4 text-base font-bold text-white sm:p-5 sm:text-lg">
                        {title}
                      </span>
                      <span className="absolute right-3 top-3 rounded-full bg-primary-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-black sm:text-xs">
                        Explore
                      </span>
                    </span>
                    <span className="distinction-card-face distinction-card-back">
                      <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-primary-gold">Our Distinction</span>
                      <span className="mb-3 block text-lg font-bold text-white sm:text-xl">{title}</span>
                      <span className="block text-sm leading-relaxed text-white/80">{description}</span>
                    </span>
                  </span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
