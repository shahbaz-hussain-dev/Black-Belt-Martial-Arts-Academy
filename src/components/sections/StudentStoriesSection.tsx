"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaChild, FaUserFriends, FaDumbbell } from "react-icons/fa";
import { Container } from "@/components/ui";

const TRAINING_PATHS = [
  {
    age: "Ages 5–12",
    title: "Kids Classes",
    description: "Build coordination, discipline, and confidence in a safe, supervised environment.",
    Icon: FaChild,
  },
  {
    age: "Ages 13–17",
    title: "Teen Training",
    description: "Develop strength, focus, and steady progress alongside a supportive peer group.",
    Icon: FaUserFriends,
  },
  {
    age: "Adults 18+",
    title: "Adult Training",
    description: "Work on fitness and self-defense with beginner-friendly classes and clear goals.",
    Icon: FaDumbbell,
  },
];

export default function StudentStoriesSection() {
  return (
    <section className="bg-primary-black py-20 text-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-gold">
            Find your path
          </p>
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">Student Stories</h2>
          <p className="mx-auto max-w-2xl text-base text-neutral-lightGray md:text-lg">
            Every age group has its own goals. Explore the training focus that fits your journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TRAINING_PATHS.map(({ age, title, description, Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-primary-gold/60 hover:bg-white/[0.07] md:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full border border-primary-gold/40 px-3 py-1 text-xs font-semibold text-primary-gold">
                  {age}
                </span>
                <Icon aria-hidden="true" className="text-2xl text-primary-gold" />
              </div>
              <h3 className="mb-3 text-2xl font-bold text-white">{title}</h3>
              <p className="mb-7 flex-1 text-sm leading-relaxed text-neutral-lightGray md:text-base">
                {description}
              </p>
              <Link
                href="/programs"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary-gold transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-gold"
              >
                Explore programs <span aria-hidden="true">→</span>
              </Link>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
