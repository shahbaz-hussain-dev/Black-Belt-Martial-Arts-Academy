"use client";

import { motion } from "framer-motion";
import { WHY_CHOOSE_US } from "@/constants/data";

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-primary-black">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-full h-64 bg-gradient-to-br from-neutral-darkGray to-primary-black flex items-center justify-center">
                  <span className="text-white text-6xl">🥋</span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-primary-black mb-3 flex items-center gap-2">
                    <span className="text-primary-gold text-3xl">✓</span>
                    {item.title}
                  </h3>
                  <p className="text-neutral-mediumGray leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
