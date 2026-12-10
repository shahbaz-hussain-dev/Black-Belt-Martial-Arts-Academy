"use client";

import { useState } from "react";

const PROGRAM_CARDS = [
  {
    title: "Kids Classes",
    age: "Ages 5–12",
    description: "A positive introduction to martial arts focused on coordination, discipline, and confidence.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Teen Training",
    age: "Ages 13–17",
    description: "Build strength and self-belief through structured training and steady skill development.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Adult Classes",
    age: "Ages 18+",
    description: "Beginner-friendly training for adults working toward better fitness, practical skills, and focus.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=450&fit=crop&q=80",
  },
  {
    title: "Advanced Black Belt",
    age: "Advanced students",
    description: "Focused training for advanced technique, tournament preparation, and leadership skills.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&h=450&fit=crop&q=80",
  },
];

export default function ProgramCards() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
      {PROGRAM_CARDS.map(({ title, age, description, image }, index) => {
        const flipped = flippedCard === index;

        return (
          <button
            key={title}
            type="button"
            aria-label={`${title}: ${flipped ? "hide" : "show"} details`}
            aria-pressed={flipped}
            onClick={() => setFlippedCard(flipped ? null : index)}
            className={`distinction-card block w-full text-left ${flipped ? "is-flipped" : ""}`}
          >
            <span className="distinction-card-inner">
              <span className="distinction-card-face distinction-card-front">
                <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="mb-1 block text-xs font-semibold text-primary-gold">{age}</span>
                  <span className="block text-base font-bold text-white sm:text-lg">{title}</span>
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white sm:right-4 sm:top-4 sm:text-xs">
                  Explore
                </span>
              </span>
              <span className="distinction-card-face distinction-card-back">
                <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-primary-gold">{age}</span>
                <span className="mb-2 block text-lg font-bold text-white sm:text-xl">{title}</span>
                <span className="mb-3 block text-xs leading-relaxed text-white/80 sm:text-sm">{description}</span>
                <span className="mt-auto block text-xs font-semibold text-primary-gold">Tap to return</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
