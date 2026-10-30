"use client";

import { motion } from "framer-motion";

type AnimatedHeadlineProps = {
  text: string;
  className?: string;
};

// Reveals the headline one word at a time. Screen readers still get the full text in order.
export default function AnimatedHeadline({ text, className = "" }: AnimatedHeadlineProps) {
  const words = text.split(" ");

  return (
    <h1 className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="mr-[0.25em] inline-block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08, duration: 0.5 }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}
